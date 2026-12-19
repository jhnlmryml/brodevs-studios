import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { confirmationEmail, internalInquiryEmail, LOGO_CID } from "@/lib/contactEmails";
import { contactSchema, mapZodErrors, sanitizeContact } from "@/lib/contactValidation";

export const runtime = "nodejs";

const TOKEN_MIN_AGE_MS = 3000;
const TOKEN_MAX_AGE_MS = 60 * 60 * 1000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 8192;
const rateBuckets = new Map();
const usedTokens = new Map();
let logoPromise;

const response = (body, status = 200, headers = {}) => NextResponse.json(body, {
   status,
   headers: { "Cache-Control": "no-store", ...headers },
});

function getSecret() {
   const secret = process.env.CONTACT_FORM_SECRET?.trim();
   return secret && secret.length >= 32 ? secret : null;
}

function signToken(payload, secret) {
   return createHmac("sha256", secret).update(payload).digest("hex");
}

function createToken(secret) {
   const payload = `${Date.now()}.${randomBytes(16).toString("hex")}`;
   return `${payload}.${signToken(payload, secret)}`;
}

function verifyToken(token, secret) {
   if (typeof token !== "string" || !/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token)) return false;
   const lastDot = token.lastIndexOf(".");
   const payload = token.slice(0, lastDot);
   const supplied = Buffer.from(token.slice(lastDot + 1), "hex");
   const expected = Buffer.from(signToken(payload, secret), "hex");
   if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return false;
   const age = Date.now() - Number(payload.split(".")[0]);
   return age >= TOKEN_MIN_AGE_MS && age <= TOKEN_MAX_AGE_MS && !usedTokens.has(token);
}

function pruneBuckets(now) {
   for (const [key, bucket] of rateBuckets) {
      if (bucket.expiresAt <= now) rateBuckets.delete(key);
   }
   for (const [token, expiresAt] of usedTokens) {
      if (expiresAt <= now) usedTokens.delete(token);
   }
}

function checkRateLimit(request, secret) {
   const now = Date.now();
   pruneBuckets(now);
   const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
   const key = signToken(ip, secret);
   const bucket = rateBuckets.get(key);
   if (bucket && bucket.count >= RATE_MAX_REQUESTS) {
      return Math.ceil((bucket.expiresAt - now) / 1000);
   }
   if (bucket) bucket.count += 1;
   else rateBuckets.set(key, { count: 1, expiresAt: now + RATE_WINDOW_MS });
   return 0;
}

async function readLimitedBody(request) {
   if (!request.body) return "";
   const chunks = [];
   let total = 0;
   for await (const chunk of request.body) {
      total += chunk.byteLength;
      if (total > MAX_BODY_BYTES) throw new Error("BODY_TOO_LARGE");
      chunks.push(Buffer.from(chunk));
   }
   return Buffer.concat(chunks).toString("utf8");
}

function getMailConfig() {
   const user = process.env.GMAIL_USER?.trim();
   const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
   const to = process.env.CONTACT_TO_EMAIL?.trim() || user;
   const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
   const port = Number(process.env.SMTP_PORT || 465);
   const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
   if (!user || !password || !to || !Number.isInteger(port) || port < 1 || port > 65535) return null;
   if (!contactSchema.shape.email.safeParse(user).success || !contactSchema.shape.email.safeParse(to).success) return null;
   return { user, password, to, host, port, secure };
}

async function getLogo() {
   logoPromise ||= readFile(join(process.cwd(), "public", "assets", "brodevs-email-logo.png"));
   return logoPromise;
}

export async function GET() {
   const secret = getSecret();
   if (!secret) return response({ message: "Contact form is temporarily unavailable." }, 503);
   return response({ token: createToken(secret) });
}

export async function POST(request) {
   const secret = getSecret();
   if (!secret) return response({ message: "Contact form is temporarily unavailable." }, 503);

   const retryAfter = checkRateLimit(request, secret);
   if (retryAfter) return response({ message: "Too many requests. Please try again later." }, 429, { "Retry-After": String(retryAfter) });

   const origin = request.headers.get("origin");
   if (origin) {
      try {
         if (new URL(origin).host !== (request.headers.get("host") || new URL(request.url).host)) {
            return response({ message: "Request origin is not allowed." }, 403);
         }
      } catch {
         return response({ message: "Request origin is not allowed." }, 403);
      }
   }

   if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return response({ message: "Expected a JSON request." }, 415);
   }

   let payload;
   try {
      payload = JSON.parse(await readLimitedBody(request));
   } catch (error) {
      return error.message === "BODY_TOO_LARGE"
         ? response({ message: "Your message is too large." }, 413)
         : response({ message: "Invalid request body." }, 400);
   }

   if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return response({ message: "Invalid request body." }, 400);
   }

   if (!verifyToken(payload.token, secret)) {
      return response({ code: "INVALID_TOKEN", message: "Please wait a moment and try again." }, 400);
   }

   const cleaned = sanitizeContact(payload);
   if (cleaned.website) return response({ ok: true, confirmationSent: true });

   const parsed = contactSchema.safeParse(cleaned);
   if (!parsed.success) {
      return response({ message: "Please fix the highlighted fields.", errors: mapZodErrors(parsed.error.issues) }, 422);
   }

   const config = getMailConfig();
   if (!config) return response({ message: "Contact form is temporarily unavailable." }, 503);

   usedTokens.set(payload.token, Date.now() + TOKEN_MAX_AGE_MS);
   const transport = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: { user: config.user, pass: config.password },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      tls: { minVersion: "TLSv1.2" },
   });
   const from = { name: "BRODEVS STUDIOS", address: config.user };
   let attachments;
   try {
      attachments = [{ filename: "brodevs-studios-logo.png", content: await getLogo(), cid: LOGO_CID, contentDisposition: "inline" }];
   } catch {
      usedTokens.delete(payload.token);
      console.error("Contact email logo could not be loaded.");
      return response({ message: "Contact form is temporarily unavailable." }, 503);
   }

   try {
      const internal = await transport.sendMail({
         from,
         to: config.to,
         replyTo: { name: parsed.data.name, address: parsed.data.email },
         ...internalInquiryEmail(parsed.data),
         attachments,
      });
      if (!internal.accepted?.length) throw new Error("SMTP did not accept the notification.");
   } catch (error) {
      usedTokens.delete(payload.token);
      transport.close();
      console.error("Contact notification delivery failed:", error.code || error.responseCode || "SMTP error");
      return response({ message: "We could not send your inquiry. Please try again later." }, 502);
   }

   let confirmationSent = true;
   try {
      const confirmation = await transport.sendMail({
         from,
         to: parsed.data.email,
         replyTo: config.to,
         ...confirmationEmail(parsed.data),
         attachments,
      });
      confirmationSent = Boolean(confirmation.accepted?.length);
   } catch (error) {
      confirmationSent = false;
      console.error("Contact confirmation delivery failed:", error.code || error.responseCode || "SMTP error");
   }

   transport.close();

   return response({ ok: true, confirmationSent });
}
