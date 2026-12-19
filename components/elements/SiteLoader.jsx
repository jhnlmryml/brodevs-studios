"use client";

import { useProgress } from "@react-three/drei";
import React, { useEffect, useMemo, useRef, useState } from "react";

const SWEEP_KEYFRAMES = `
@keyframes site-loader-sweep {
   0% {
      transform: translate3d(0, 0, 0) skewX(-18deg);
      opacity: 0;
   }
   16% {
      opacity: 0.9;
   }
   50% {
      transform: translate3d(360%, 0, 0) skewX(-18deg);
      opacity: 0.9;
   }
   100% {
      transform: translate3d(640%, 0, 0) skewX(-18deg);
      opacity: 0;
   }
}
`;

export function SiteLoader({ isReady = false, onComplete }) {
   const { progress } = useProgress();

   const [displayProgress, setDisplayProgress] = useState(0);

   const rafRef = useRef(null);
   const completedRef = useRef(false);

   const rawProgress = useMemo(() => {
      return Math.max(0, Math.min(progress || 0, 100));
   }, [progress]);

   const targetProgress = isReady
      ? 100
      : Math.min(rawProgress, 99);

   useEffect(() => {
      const tick = () => {
         setDisplayProgress((prev) => {
            const diff = targetProgress - prev;

            if (Math.abs(diff) < 0.08) {
               return targetProgress;
            }

            const step = isReady
               ? Math.max(3, diff * 2)
               : Math.max(1.5, diff * 0.8);

            const next = prev + step;
            return next > targetProgress ? targetProgress : next;
         });

         rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);

      return () => {
         if (rafRef.current) {
            window.cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
         }
      };
   }, [targetProgress, isReady]);

   useEffect(() => {
      if (!isReady) return;
      if (completedRef.current) return;
      if (displayProgress < 99.85) return;

      completedRef.current = true;

      const timeoutId = window.setTimeout(() => {
         onComplete?.();
      }, 80);

      return () => {
         window.clearTimeout(timeoutId);
      };
   }, [displayProgress, isReady, onComplete]);

   const safeProgress = Math.max(0, Math.min(Math.round(displayProgress), 100));

   return (
      <>
         <style>{SWEEP_KEYFRAMES}</style>

         <div className="js-site-loader fixed inset-0 z-[120] overflow-hidden select-none">
            <div className="js-loader-curtain-top absolute inset-x-0 top-0 h-1/2 bg-[#050505]" />
            <div className="js-loader-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#050505]" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,71,255,0.14),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_24%)]" />

            <div className="js-loader-status absolute inset-0 flex items-center justify-center px-14 sm:px-6">
               <div className="w-full max-w-[460px] text-center">
                  <div className="relative mx-auto h-[72px] w-[250px] sm:h-[84px] sm:w-[300px]">
                     <img
                        src="/assets/Brodevs-Studios.svg"
                        alt="BRODEVS STUDIOS"
                        className="h-full w-full object-contain opacity-90"
                        decoding="async"
                        fetchPriority="high"
                     />

                     <div
                        className="loader-sweep pointer-events-none absolute inset-y-0 left-[-18%] w-[18%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-xl"
                        style={{
                           animation: "site-loader-sweep 1.8s ease-in-out infinite",
                           willChange: "transform, opacity",
                        }}
                     />
                  </div>

                  <div className="mt-8">
                     <p className="text-[10px] uppercase tracking-[0.45em] text-white/45 sm:text-[11px]">
                        Preparing Your Experience
                     </p>

                     <div className="mt-5 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] p-1">
                        <div className="h-2 rounded-full bg-white/[0.05]">
                           <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0047FF] via-[#0047FF] to-white transition-[width] duration-200"
                              style={{ width: `${safeProgress}%` }}
                           />
                        </div>
                     </div>

                     <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/45 sm:text-[11px]">
                        <span>Loading Assets</span>
                        <span>{safeProgress}%</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
   );
}







// import {useProgress} from "@react-three/drei";
// import React from "react";
//
// export function SiteLoader() {
//    const { progress } = useProgress();
//    const safeProgress = Math.min(Math.round(progress), 100);
//
//    return (
//       <div className="js-site-loader fixed inset-0 z-[120] overflow-hidden">
//          <div className="js-loader-curtain-top absolute inset-x-0 top-0 h-1/2 bg-[#050505]" />
//          <div className="js-loader-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#050505]" />
//
//          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,71,255,0.14),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_24%)]" />
//
//          <div className="js-loader-status absolute inset-0 flex items-center justify-center px-14 sm:px-6">
//             <div className="w-full max-w-[460px] text-center">
//                <div className="relative mx-auto h-[72px] w-[250px] sm:h-[84px] sm:w-[300px]">
//                   <img
//                      src="/assets/Brodevs-Studios.svg"
//                      alt="BRODEVS STUDIOS"
//                      className="h-full w-full object-contain opacity-90"
//                   />
//                   <div className="loader-sweep absolute inset-y-0 left-[-18%] w-[18%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-xl" />
//                </div>
//
//                <div className="mt-8">
//                   <p className="text-[10px] uppercase tracking-[0.45em] text-white/45 sm:text-[11px]">
//                      Preparing Studio Experience
//                   </p>
//
//                   <div className="mt-5 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] p-1">
//                      <div className="h-2 rounded-full bg-white/[0.05]">
//                         <div
//                            className="h-full rounded-full bg-gradient-to-r from-[#0047FF] via-[#0047FF] to-white transition-[width] duration-300"
//                            style={{ width: `${safeProgress}%` }}
//                         />
//                      </div>
//                   </div>
//
//                   <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/45 sm:text-[11px]">
//                      <span>Loading Assets</span>
//                      <span>{safeProgress}%</span>
//                   </div>
//                </div>
//             </div>
//          </div>
//       </div>
//    );
// }
