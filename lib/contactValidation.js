import { z } from "zod";

const PHONE_REGEX = /^[0-9+\-().\s]{7,20}$/;

const stripTags = (value = "") => String(value).replace(/<[^>]*>?/gm, "");

const sanitizeSingleLine = (value = "") =>
   stripTags(value)
      .normalize("NFKC")
      .replace(/[\u0000-\u001F\u007F]/g, "")
      .replace(/\s+/g, " ")
      .trim();

const sanitizeMultiLine = (value = "") =>
   stripTags(value)
      .normalize("NFKC")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .replace(/[^\S\n]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

export const sanitizeContact = (values = {}) => ({
   name: sanitizeSingleLine(values.name),
   email: sanitizeSingleLine(values.email).toLowerCase(),
   phone: sanitizeSingleLine(values.phone),
   message: sanitizeMultiLine(values.message),
   website: sanitizeSingleLine(values.website),
});

export const contactSchema = z.object({
   name: z.string().min(2, "Name must be at least 2 characters.").max(80, "Name must be 80 characters or less."),
   email: z.string().min(1, "Email is required.").email("Please enter a valid email address.").max(254, "Email is too long."),
   phone: z.string().min(1, "Phone number is required.").max(20, "Phone number is too long.").refine((value) => PHONE_REGEX.test(value), {
      message: "Please enter a valid phone number.",
   }),
   message: z.string().min(20, "Message must be at least 20 characters.").max(2000, "Message must be 2000 characters or less."),
});

export const mapZodErrors = (issues = []) => {
   const errors = {};
   for (const issue of issues) {
      const field = issue.path?.[0];
      if (field && !errors[field]) errors[field] = issue.message;
   }
   return errors;
};
