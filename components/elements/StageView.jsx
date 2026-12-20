import React, {useLayoutEffect, useRef} from "react";
import gsap from "gsap";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

const SECTIONS = {
   home: Hero,
   work: Work,
   services: Services,
   about: About,
   contact: Contact,
};

export function StageView({
                      activeSection,
                      onNavigate,
                      onOpenBooking,
                      onLogoReady,
                      isRevealed,
                      selectedVideo,
                      onVideoSelect,
                      youtubeFeed,
                      onLoadMoreVideos,
                   }) {
   const stageRef = useRef(null);
   const shellRef = useRef(null);
   const SectionComponent = SECTIONS[activeSection];

   useLayoutEffect(() => {
      if (!isRevealed || !stageRef.current || !shellRef.current) return;

      const ctx = gsap.context(() => {
         const shell = shellRef.current;
         const items = shell.querySelectorAll("[data-stage-item]");

         gsap.killTweensOf(shell);
         gsap.killTweensOf(items);

         gsap.set(shell, {
            autoAlpha: 0,
            y: 22,
            scale: 0.992,
            force3D: true,
         });

         gsap.set(items, {
            autoAlpha: 0,
            y: 14,
            force3D: true,
         });

         const tl = gsap.timeline({
            defaults: {
               overwrite: "auto",
            },
         });

         tl.to(shell, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            ease: "power2.out",
         }).to(
            items,
            {
               autoAlpha: 1,
               y: 0,
               duration: 0.5,
               stagger: 0.045,
               ease: "power3.out",
            },
            0.05
         );
      }, stageRef);

      return () => ctx.revert();
   }, [activeSection, isRevealed]);

   return (
      <div
         ref={stageRef}
         className="pointer-events-none relative z-10 flex h-full items-center justify-center px-4 pb-16 pt-20 sm:px-6 lg:px-8"
      >
         <div className="w-full max-w-[1460px]">
            <div
               ref={shellRef}
               key={activeSection}
               data-stage-shell
               className="will-change-transform"
            >
               <SectionComponent
                  onNavigate={onNavigate}
                  onOpenBooking={onOpenBooking}
                  onLogoReady={activeSection === "home" ? onLogoReady : undefined}
                  selectedVideo={selectedVideo}
                  onVideoSelect={onVideoSelect}
                  youtubeFeed={youtubeFeed}
                  onLoadMore={onLoadMoreVideos}
               />
            </div>
         </div>
      </div>
   );
}
