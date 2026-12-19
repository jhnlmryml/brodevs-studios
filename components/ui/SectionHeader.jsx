"use client";

import React from "react";
import SectionBackButton from "@/components/ui/SectionBackButton";
import {FontStyle} from "@/lib/Fonts";


const SectionHeader = ({ title, onBack, className = "" }) => {
   return (
      <div
         data-stage-item
         className={`mb-6 flex w-full items-center justify-between gap-4 sm:mb-7 lg:mb-8 ${className}`}
      >
         <SectionBackButton onClick={onBack} />

         <p
            className="shrink-0 text-right text-[12px] sm:text-[14px] lg:text-[16px] font-black uppercase tracking-[0.24em] text-[#0047FF] [text-shadow:0_0_12px_rgba(0,71,255,0.16)] "
            style={FontStyle}
         >
            {title}
         </p>
      </div>
   );
};

export default SectionHeader;
