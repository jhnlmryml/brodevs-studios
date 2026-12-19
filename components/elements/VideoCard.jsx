import React, {memo} from "react";
import {Play} from "lucide-react";

export const VideoCard = memo(function VideoCard({ video, isActive, onSelect }) {
   return (
      <button
         type="button"
         onClick={() => onSelect?.(video)}
         aria-pressed={isActive}
         className={`group grid w-full transform-gpu grid-cols-[84px_minmax(0,1fr)_auto] items-center gap-3 rounded-[16px] border px-2.5 py-2.5 text-left transition-[transform,border-color,background-color,box-shadow,opacity] duration-200 ease-out sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-4 sm:rounded-[18px] sm:px-3 sm:py-3 lg:grid-cols-[120px_minmax(0,1fr)_auto] lg:rounded-[20px] ${
            isActive
               ? "border-[#0047FF]/40 bg-white/[0.06] shadow-[0_0_0_1px_rgba(0,71,255,0.12)]"
               : "border-white/10 bg-black/20 hover:-translate-y-[1px] hover:border-white/20 hover:bg-white/[0.04]"
         }`}
      >
         <img
            src={video.poster}
            alt={video.title}
            loading="lazy"
            decoding="async"
            className="aspect-video w-full rounded-[12px] object-cover sm:rounded-[13px] lg:rounded-[14px]"
         />

         <div className="min-w-0">
            <p className="line-clamp-2 text-[12px] font-medium leading-tight text-white sm:text-sm lg:text-base">
               {video.title}
            </p>

            <p className="mt-1 truncate text-[9px] uppercase tracking-[0.2em] text-white/45 sm:text-[10px] lg:text-[11px]">
               {video.meta}
            </p>
         </div>

         <div className="flex shrink-0 items-center justify-end">
            {isActive ? (
               <span className="rounded-full border border-[#0047FF]/25 bg-[#0047FF]/10 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.2em] text-[#0047FF] sm:px-3 sm:text-[10px]">
                  Playing
               </span>
            ) : (
               <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/55 transition-all duration-200 ease-out group-hover:border-white/20 group-hover:text-white">
                  <Play size={14} fill="currentColor" />
               </span>
            )}
         </div>
      </button>
   );
});
