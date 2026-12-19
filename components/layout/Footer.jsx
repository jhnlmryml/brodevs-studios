"use client";

import React from "react";
import { Youtube } from "lucide-react";

const youtubeUrl = process.env.NEXT_PUBLIC_YOUTUBE_URL;

const Footer = ({ onOpenBooking }) => {
   return (
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-[20] px-4 pb-4 sm:px-6 lg:px-8">
         <div className="mx-auto flex max-w-[1560px] justify-center">
            <div className="pointer-events-auto flex items-center gap-4 rounded-full border border-white/10 bg-black/38 px-5 py-3 backdrop-blur-2xl">
               {youtubeUrl && (
                  <>
                     <div className="flex items-center gap-4 text-white/50">
                        <a
                           href={youtubeUrl}
                           target="_blank"
                           rel="noreferrer"
                           className="transition-colors duration-300 hover:text-white"
                           aria-label="YouTube"
                        >
                           <Youtube size={16} />
                        </a>
                     </div>
                     <div className="h-4 w-px bg-white/10" />
                  </>
               )}

               <button
                  type="button"
                  onClick={onOpenBooking}
                  className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/68 transition-colors duration-300 hover:text-white"
               >
                  <span className="relative flex h-3 w-3 items-center justify-center">
                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0047FF]/55" />
                     <span className="relative h-1.5 w-1.5 rounded-full bg-[#0047FF]/80 shadow-[0_0_12px_rgba(0,71,255,0.35)] transition-transform duration-300 group-hover:scale-125" />
                  </span>

                  <span>Book a Call</span>
               </button>
            </div>
         </div>
      </footer>
   );
};

export default Footer;
