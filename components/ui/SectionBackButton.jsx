"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import {FontStyle} from "@/lib/Fonts";

const SectionBackButton = ({ onClick, label = "Back", className = "" }) => {
   return (
      <button
         type="button"
         onClick={onClick}
         className={`group pointer-events-auto inline-flex h-12 items-center gap-3 rounded-full border border-white/10 bg-black/24 px-4 pr-5 text-[10px] sm:text-[12px] lg:text-[14px] font-black uppercase tracking-[0.22em] text-white/92 [text-shadow:0_0_12px_rgba(255,255,255,0.12)] transition-all duration-300 hover:border-white/18 hover:bg-white/[0.03] hover:text-white ${className}`}
         style={FontStyle}
      >
         <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/80 transition-all duration-300 group-hover:border-white/20 group-hover:text-white">
            <ArrowLeft size={14} strokeWidth={1.9} />
         </span>

         <span>{label}</span>
      </button>
   );
};

export default SectionBackButton;