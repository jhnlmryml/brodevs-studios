"use client";

import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";

const About = ({ onNavigate }) => {
   return (
      <section className="flex min-h-[calc(100vh-180px)] items-center px-4 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-10 xl:px-12">
         <div className="w-full max-w-[980px]">
            <SectionHeader
               title="About"
               onBack={() => onNavigate?.("home")}
               className="mb-4 sm:mb-5 lg:mb-6"
            />

            <div
               data-stage-item
               className="
                  rounded-[22px] border border-white/10 bg-black/40
                  px-4 py-5 shadow-[0_18px_60px_rgba(0,0,0,0.35)]
                  sm:rounded-[24px] sm:px-5 sm:py-6
                  md:px-6 md:py-7
                  lg:rounded-[30px] lg:px-8 lg:py-8
                  xl:px-9 xl:py-9
               "
            >
               <div className="space-y-5 sm:space-y-6 lg:space-y-7">
                  <p
                     className="
                        max-w-[24ch]
                        text-[clamp(1.7rem,5.4vw,4.4rem)]
                        font-semibold tracking-[-0.05em] text-white
                        leading-[0.98]
                        sm:leading-[0.96]
                     "
                  >
                     BRODEVS STUDIOS designs and develops digital experiences that
                     make ambitious ideas feel unmistakable online.
                  </p>

                  <p
                     className="
                        max-w-[34ch]
                        text-[clamp(1.05rem,2.8vw,2rem)]
                        font-medium text-white/72
                        leading-[1.28]
                        sm:leading-[1.22]
                        lg:leading-[1.18]
                     "
                  >
                     From clear strategy and expressive design to fast, thoughtful
                     development, we build websites made to move people and businesses forward.
                  </p>

                  <p className="text-[9px] uppercase tracking-[0.28em] text-[#0047FF]/90 sm:text-[10px] sm:tracking-[0.3em] md:text-[11px] md:tracking-[0.32em]">
                     Design boldly. Build with purpose.
                  </p>
               </div>
            </div>
         </div>
      </section>
   );
};

export default About;
