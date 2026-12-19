"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { InlineWidget } from "react-calendly";

const CALENDLY_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/d/dwhn-w4w-fgj/let-s-build-something-together";

const BookingModal = ({ isOpen, onClose }) => {
   useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (e) => {
         if (e.key === "Escape") onClose?.();
      };

      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";

      return () => {
         document.removeEventListener("keydown", handleKeyDown);
         document.body.style.overflow = "";
      };
   }, [isOpen, onClose]);

   if (!isOpen) return null;

   return (
      <div className="fixed inset-0 z-[130] flex items-center justify-center p-3 sm:p-4">
         <button
            type="button"
            aria-label="Close booking modal backdrop"
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
         />

         <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-[1040px] overflow-hidden rounded-[24px] border border-white/10 bg-[#090909]/95 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:rounded-[28px]"
         >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,71,255,0.14),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_22%)]" />

            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
               <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#0047FF]/80">
                     Book Now
                  </p>

                  <h3
                     id="booking-modal-title"
                     className="mt-2 text-xl font-semibold leading-tight text-white sm:text-2xl"
                  >
                     Talk through your digital project
                  </h3>

                  <p className="mt-2 max-w-[560px] text-sm leading-6 text-white/60">
                     Choose a time to discuss your website, creative direction,
                     and what you want to build next.
                  </p>
               </div>

               <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08]"
               >
                  <X size={16} />
               </button>
            </div>

            <div className="relative z-10 p-2 sm:p-3">
               <div className="overflow-hidden rounded-[20px] border border-white/10 bg-black/30">
                  <div className="h-[72dvh] min-h-[540px] max-h-[720px] w-full sm:h-[74dvh] lg:h-[700px]">
                     <InlineWidget
                        url={CALENDLY_URL}
                        styles={{
                           width: "100%",
                           height: "100%",
                           minWidth: "320px",
                           minHeight: "540px",
                        }}
                        utm={{
                           utmSource: "website",
                           utmMedium: "booking-modal",
                           utmCampaign: "brodevs-studios",
                        }}
                        pageSettings={{
                           hideEventTypeDetails: false,
                           hideLandingPageDetails: false,
                           primaryColor: "0047ff",
                           textColor: "ffffff",
                           backgroundColor: "090909",
                        }}
                     />
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default BookingModal;
