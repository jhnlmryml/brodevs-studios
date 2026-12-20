"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import SectionHeader from "@/components/ui/SectionHeader";
import { contactSchema, mapZodErrors, sanitizeContact } from "@/lib/contactValidation";

const createInitialForm = () => ({
   name: "",
   email: "",
   phone: "",
   message: "",
   website: "",
});

const requestFormToken = async () => {
   const response = await fetch("/api/contact", { cache: "no-store" });
   if (!response.ok) throw new Error("Contact form is unavailable.");
   const data = await response.json();
   if (!data.token) throw new Error("Contact form is unavailable.");
   return data.token;
};

const Contact = ({ onNavigate }) => {
   const [form, setForm] = useState(createInitialForm);
   const [errors, setErrors] = useState({});
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [formToken, setFormToken] = useState("");

   useEffect(() => {
      let active = true;
      requestFormToken()
         .then((token) => { if (active) setFormToken(token); })
         .catch(() => { if (active) setFormToken(""); });
      return () => { active = false; };
   }, []);

   const clearFieldError = (fieldName) => {
      setErrors((prev) => {
         if (!prev[fieldName]) return prev;
         const next = { ...prev };
         delete next[fieldName];
         return next;
      });
   };

   const validateField = (fieldName, nextValues) => {
      const cleaned = sanitizeContact(nextValues);
      const result = contactSchema.safeParse(cleaned);

      if (result.success) {
         setErrors((prev) => {
            if (!prev[fieldName]) return prev;
            const next = { ...prev };
            delete next[fieldName];
            return next;
         });
         return;
      }

      const nextErrors = mapZodErrors(result.error.issues);

      setErrors((prev) => {
         const updated = { ...prev };

         if (nextErrors[fieldName]) {
            updated[fieldName] = nextErrors[fieldName];
         } else {
            delete updated[fieldName];
         }

         return updated;
      });
   };

   const handleChange = (e) => {
      const { name, value } = e.target;

      setForm((prev) => ({
         ...prev,
         [name]: value,
      }));

      clearFieldError(name);
   };

   const handleBlur = (e) => {
      const { name, value } = e.target;

      validateField(name, {
         ...form,
         [name]: value,
      });
   };

   const handleSubmit = async (e) => {
      e.preventDefault();

      const cleaned = sanitizeContact(form);
      const result = contactSchema.safeParse(cleaned);

      if (!result.success) {
         setErrors(mapZodErrors(result.error.issues));
         toast.error("Please fix the highlighted fields.");
         return;
      }

      if (!formToken) {
         toast.error("Please wait a moment and try again.");
         requestFormToken().then(setFormToken).catch(() => {});
         return;
      }

      setIsSubmitting(true);

      try {
         const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...result.data, website: cleaned.website, token: formToken }),
         });
         const data = await response.json();
         if (!response.ok) {
            if (data.errors) setErrors(data.errors);
            if (data.code === "INVALID_TOKEN") {
               setFormToken("");
               requestFormToken().then(setFormToken).catch(() => {});
            }
            throw new Error(data.message || "Failed to send inquiry. Please try again.");
         }

         toast.success(data.confirmationSent === false
            ? "Inquiry sent. Your confirmation email may be delayed."
            : "Inquiry sent successfully.");
         setForm(createInitialForm());
         setErrors({});
         setFormToken("");
         requestFormToken().then(setFormToken).catch(() => {});
      } catch (error) {
         toast.error(error.message || "Failed to send inquiry. Please try again.");
      } finally {
         setIsSubmitting(false);
      }
   };

   const inputClass = (fieldName, isTextarea = false) => {
      const base =
         "w-full text-sm text-white outline-none transition-colors duration-300 placeholder:text-white/30";
      const shape = isTextarea
         ? "resize-none rounded-[22px] px-4 py-4"
         : "min-h-[54px] rounded-[18px] px-4";
      const state = errors[fieldName]
         ? "border border-[#0047FF]/60 bg-white/[0.05] focus:border-[#0047FF]"
         : "border border-white/10 bg-white/[0.04] focus:border-[#0047FF]/40";

      return `${base} ${shape} ${state}`;
   };

   return (
      <section id="contact" className="grid min-h-[calc(100vh-180px)] items-center max-sm:px-2 pointer-events-auto">
         <div className="mx-auto w-full max-w-[720px]">
            <SectionHeader
               title="Contact"
               onBack={() => onNavigate?.("home")}
            />

            <div data-stage-item className="text-center">
               <h2 className="mt-2 text-[clamp(2.1rem,4.6vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">
                  Let&apos;s build what&apos;s next.
               </h2>
            </div>

            <form
               data-stage-item
               onSubmit={handleSubmit}
               noValidate
               className="overflow-hidden overflow-y-auto no-scrollbar h-[min(58vh,calc(100svh-240px))]  md:h-[min(56vh,calc(100svh-240px))] mt-8 rounded-[28px] border border-white/10 bg-black/35 p-5 backdrop-blur-2xl sm:p-6"
            >
               <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                     id="website"
                     name="website"
                     type="text"
                     value={form.website}
                     onChange={handleChange}
                     tabIndex={-1}
                     autoComplete="off"
                  />
               </div>

               <div>
                  <input
                     id="name"
                     name="name"
                     type="text"
                     value={form.name}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="Name"
                     autoComplete="name"
                     maxLength={80}
                     aria-invalid={Boolean(errors.name)}
                     aria-describedby={errors.name ? "name-error" : undefined}
                     className={inputClass("name")}
                  />
                  {errors.name && (
                     <p id="name-error" className="mt-2 text-xs text-[#0047FF]">
                        {errors.name}
                     </p>
                  )}
               </div>

               <div className="mt-4">
                  <input
                     id="email"
                     name="email"
                     type="email"
                     value={form.email}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="Email"
                     autoComplete="email"
                     maxLength={254}
                     aria-invalid={Boolean(errors.email)}
                     aria-describedby={errors.email ? "email-error" : undefined}
                     className={inputClass("email")}
                  />
                  {errors.email && (
                     <p id="email-error" className="mt-2 text-xs text-[#0047FF]">
                        {errors.email}
                     </p>
                  )}
               </div>

               <div className="mt-4">
                  <input
                     id="phone"
                     name="phone"
                     type="tel"
                     value={form.phone}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="Phone Number"
                     autoComplete="tel"
                     inputMode="tel"
                     maxLength={20}
                     aria-invalid={Boolean(errors.phone)}
                     aria-describedby={errors.phone ? "phone-error" : undefined}
                     className={inputClass("phone")}
                  />
                  {errors.phone && (
                     <p id="phone-error" className="mt-2 text-xs text-[#0047FF]">
                        {errors.phone}
                     </p>
                  )}
               </div>

               <div className="mt-4">
                  <textarea
                     id="message"
                     name="message"
                     value={form.message}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="Tell us about your website or digital project"
                     rows={6}
                     maxLength={2000}
                     aria-invalid={Boolean(errors.message)}
                     aria-describedby={
                        errors.message ? "message-error" : "message-help"
                     }
                     className={inputClass("message", true)}
                  />
                  <div className="mt-2 flex items-center justify-between gap-4">
                     <p id="message-help" className="text-xs text-white/45">
                        Minimum 20 characters.
                     </p>
                     <p className="text-xs text-white/45">
                        {form.message.length}/2000
                     </p>
                  </div>
                  {errors.message && (
                     <p id="message-error" className="mt-2 text-xs text-[#0047FF]">
                        {errors.message}
                     </p>
                  )}
               </div>

               <div className="mt-6 flex justify-center">
                  <button
                     type="submit"
                     disabled={isSubmitting}
                     className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#0047FF]/40 bg-[#0047FF] px-8 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-all duration-300 hover:scale-[1.02] hover:border-[#0047FF] hover:bg-[#0047FF] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                     {isSubmitting ? "Sending..." : "Send Inquiry"}
                  </button>
               </div>
            </form>
         </div>
      </section>
   );
};

export default Contact;
