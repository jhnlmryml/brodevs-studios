"use client";

import React, { Fragment, useLayoutEffect, useMemo, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import {FontStyle} from "@/lib/Fonts";

const NAV_ITEMS = [
   { key: "work", label: "Work" },
   { key: "services", label: "Services" },
   { key: "about", label: "About" },
   { key: "contact", label: "Contact" },
];


function HeroDivider() {
   return (
      <div
         aria-hidden="true"
         data-hero-divider
         className="flex h-6 w-14 items-center justify-center lg:h-10 lg:w-6"
      >
         <span className="relative block h-px w-full bg-white/10 lg:h-full lg:w-px">
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0047FF]/75" />
         </span>
      </div>
   );
}

const splitLabel = (label) =>
   label.split("").map((char, index) => ({
      id: `${label}-${index}`,
      char: char === " " ? "\u00A0" : char,
   }));

const Hero = ({ onNavigate, onLogoReady }) => {
   const sectionRef = useRef(null);
   const logoStageRef = useRef(null);
   const loadedRef = useRef(false);
   const playedRef = useRef(false);
   const buttonRefs = useRef({});
   const hoverTweensRef = useRef({});

   const labelMap = useMemo(() => {
      return Object.fromEntries(
         NAV_ITEMS.map((item) => [item.key, splitLabel(item.label)])
      );
   }, []);

   const setButtonRef = (key) => (node) => {
      if (!buttonRefs.current[key]) {
         buttonRefs.current[key] = {
            button: null,
            primary: [],
            ghost: [],
            underline: null,
         };
      }

      buttonRefs.current[key].button = node;
   };

   const setUnderlineRef = (key) => (node) => {
      if (!buttonRefs.current[key]) {
         buttonRefs.current[key] = {
            button: null,
            primary: [],
            ghost: [],
            underline: null,
         };
      }

      buttonRefs.current[key].underline = node;
   };

   const setCharRef = (key, layer, index) => (node) => {
      if (!buttonRefs.current[key]) {
         buttonRefs.current[key] = {
            button: null,
            primary: [],
            ghost: [],
            underline: null,
         };
      }

      buttonRefs.current[key][layer][index] = node;
   };

   const killHoverTween = (key) => {
      const tween = hoverTweensRef.current[key];
      if (tween) {
         tween.kill();
         delete hoverTweensRef.current[key];
      }
   };

   const animateButton = (key, isEntering) => {
      const item = buttonRefs.current[key];
      if (!item) return;

      const { button, primary, ghost, underline } = item;
      if (!button || !underline || !primary.length || !ghost.length) return;

      killHoverTween(key);

      const charsPrimary = primary.filter(Boolean);
      const charsGhost = ghost.filter(Boolean);

      gsap.killTweensOf([button, underline, ...charsPrimary, ...charsGhost]);

      const directionMap = {
         work: "start",
         services: "end",
         about: "center",
         contact: "edges",
      };

      const staggerFrom = directionMap[key] || "start";

      const tl = gsap.timeline({
         defaults: {
            ease: "power3.out",
         },
      });

      if (isEntering) {
         tl.to(
            button,
            {
               y: -2,
               duration: 0.28,
            },
            0
         )
            .to(
               underline,
               {
                  scaleX: 1,
                  duration: 0.38,
                  ease: "expo.out",
               },
               0
            )
            .to(
               charsPrimary,
               {
                  yPercent: -135,
                  rotateX: -80,
                  autoAlpha: 0,
                  duration: 0.5,
                  stagger: {
                     each: 0.018,
                     from: staggerFrom,
                  },
               },
               0
            )
            .fromTo(
               charsGhost,
               {
                  yPercent: 135,
                  rotateX: 80,
                  autoAlpha: 0,
               },
               {
                  yPercent: 0,
                  rotateX: 0,
                  autoAlpha: 1,
                  duration: 0.56,
                  stagger: {
                     each: 0.018,
                     from: staggerFrom,
                  },
                  ease: "power4.out",
               },
               0.05
            );
      } else {
         tl.to(
            button,
            {
               y: 0,
               duration: 0.26,
            },
            0
         )
            .to(
               underline,
               {
                  scaleX: 0,
                  duration: 0.28,
                  ease: "power2.out",
               },
               0
            )
            .to(
               charsGhost,
               {
                  yPercent: 135,
                  rotateX: 80,
                  autoAlpha: 0,
                  duration: 0.42,
                  stagger: {
                     each: 0.014,
                     from: "end",
                  },
               },
               0
            )
            .to(
               charsPrimary,
               {
                  yPercent: 0,
                  rotateX: 0,
                  autoAlpha: 1,
                  duration: 0.45,
                  stagger: {
                     each: 0.014,
                     from: "start",
                  },
               },
               0.02
            );
      }

      hoverTweensRef.current[key] = tl;
   };

   const handleImageLoad = () => {
      if (loadedRef.current) return;
      loadedRef.current = true;
      onLogoReady?.();
   };

   useLayoutEffect(() => {
      if (!sectionRef.current) return undefined;

      const ctx = gsap.context(() => {
         const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
         ).matches;

         const dividers = gsap.utils.toArray("[data-hero-divider]");
         const primaryChars = NAV_ITEMS.flatMap(
            (item) => buttonRefs.current[item.key]?.primary || []
         ).filter(Boolean);
         const ghostChars = NAV_ITEMS.flatMap(
            (item) => buttonRefs.current[item.key]?.ghost || []
         ).filter(Boolean);

         if (reduceMotion) {
            gsap.set(logoStageRef.current, { clearProps: "all", autoAlpha: 1 });
            gsap.set(primaryChars, {
               clearProps: "all",
               yPercent: 0,
               rotateX: 0,
               autoAlpha: 1,
            });
            gsap.set(ghostChars, {
               clearProps: "all",
               yPercent: 135,
               rotateX: 80,
               autoAlpha: 0,
            });
            gsap.set(dividers, {
               clearProps: "all",
               autoAlpha: 1,
               scale: 1,
            });
            playedRef.current = true;
            return;
         }

         gsap.set(logoStageRef.current, {
            autoAlpha: 0,
            y: 44,
            scale: 1.04,
            rotateX: 18,
            filter: "blur(18px)",
            clipPath: "inset(0 0 100% 0)",
            transformPerspective: 1400,
            transformOrigin: "center center",
            willChange: "transform, opacity, filter, clip-path",
         });

         gsap.set(primaryChars, {
            yPercent: 120,
            rotateX: 78,
            autoAlpha: 0,
            transformOrigin: "50% 50% -12px",
            willChange: "transform, opacity",
         });

         gsap.set(ghostChars, {
            yPercent: 135,
            rotateX: 80,
            autoAlpha: 0,
            transformOrigin: "50% 50% -12px",
            willChange: "transform, opacity",
         });

         gsap.set(dividers, {
            autoAlpha: 0,
            scale: 0,
            transformOrigin: "center center",
         });

         const introTl = gsap.timeline({
            paused: true,
            defaults: { ease: "expo.out" },
            onComplete: () => {
               playedRef.current = true;
            },
         });

         introTl
            .to(
               logoStageRef.current,
               {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  rotateX: 0,
                  filter: "blur(0px)",
                  clipPath: "inset(0 0 0% 0)",
                  duration: 1.25,
               },
               0
            )
            .to(
               primaryChars,
               {
                  yPercent: 0,
                  rotateX: 0,
                  autoAlpha: 1,
                  duration: 0.72,
                  stagger: 0.016,
                  ease: "power4.out",
               },
               0.38
            )
            .to(
               dividers,
               {
                  autoAlpha: 1,
                  scale: 1,
                  duration: 0.52,
                  stagger: 0.06,
                  ease: "back.out(2)",
               },
               0.72
            );

         const observer = new IntersectionObserver(
            (entries) => {
               const [entry] = entries;
               if (!entry?.isIntersecting || playedRef.current) return;

               introTl.play(0);
               observer.disconnect();
            },
            {
               threshold: 0.45,
            }
         );

         observer.observe(sectionRef.current);

         return () => {
            observer.disconnect();
         };
      }, sectionRef);

      return () => {
         Object.keys(hoverTweensRef.current).forEach((key) => {
            killHoverTween(key);
         });
         ctx.revert();
      };
   }, []);

   return (
      <section
         ref={sectionRef}
         className="grid min-h-[calc(100vh-180px)] -mt-14 items-center"
      >
         <div className="flex w-full flex-col items-center text-center">
            <div
               ref={logoStageRef}
               className="relative w-full max-w-[360px] overflow-visible sm:max-w-[460px] md:max-w-[620px] lg:max-w-[820px] xl:max-w-[980px]"
            >
               <div className="relative h-[125px] sm:h-[160px] md:h-[210px] lg:h-[270px] xl:h-[320px]">
                  <Image
                     src="/assets/Brodevs-Studios.svg"
                     alt="BRODEVS STUDIOS logo"
                     fill
                     onLoad={handleImageLoad}
                     loading="eager"
                     fetchPriority="high"
                     sizes="(max-width: 640px) 360px, (max-width: 768px) 460px, (max-width: 1024px) 620px, (max-width: 1280px) 820px, 980px"
                     className="select-none object-contain object-center scale-[1.14] -translate-y-2 sm:scale-[1.15] md:scale-[1.16] lg:scale-[1.18] xl:scale-[1.2]"
                  />
               </div>
            </div>

            <div className="pointer-events-auto -mt-2 sm:-mt-1 md:mt-0 lg:mt-1">
               <div className="flex flex-col items-center justify-center lg:flex-row">
                  {NAV_ITEMS.map((item, index) => (
                     <Fragment key={item.key}>
                        <button
                           ref={setButtonRef(item.key)}
                           type="button"
                           onClick={() => onNavigate?.(item.key)}
                           onPointerEnter={() => animateButton(item.key, true)}
                           onPointerLeave={() => animateButton(item.key, false)}
                           onFocus={() => animateButton(item.key, true)}
                           onBlur={() => animateButton(item.key, false)}
                           className="group inline-flex min-w-[180px] items-center justify-center px-3 py-2 font-extrabold text-[16px] uppercase tracking-[0.22em] text-white [text-shadow:0_0_12px_rgba(255,255,255,0.12)] transition-colors duration-300 hover:text-white sm:text-[18px] md:text-[20px] lg:min-w-0 lg:px-2 lg:py-0 lg:text-[22px]"
                           style={FontStyle}
                           aria-label={item.label}
                        >
                           <span className="relative inline-flex overflow-hidden">
                              <span
                                 aria-hidden="true"
                                 className="pointer-events-none select-none opacity-0"
                              >
                                 {item.label}
                              </span>

                              <span
                                 aria-hidden="true"
                                 className="absolute inset-0 flex items-center"
                              >
                                 {labelMap[item.key].map((char, charIndex) => (
                                    <span
                                       key={`${item.key}-primary-${char.id}`}
                                       ref={setCharRef(
                                          item.key,
                                          "primary",
                                          charIndex
                                       )}
                                       className="inline-block whitespace-pre will-change-transform"
                                    >
                                       {char.char}
                                    </span>
                                 ))}
                              </span>

                              <span
                                 aria-hidden="true"
                                 className="absolute inset-0 flex items-center"
                              >
                                 {labelMap[item.key].map((char, charIndex) => (
                                    <span
                                       key={`${item.key}-ghost-${char.id}`}
                                       ref={setCharRef(
                                          item.key,
                                          "ghost",
                                          charIndex
                                       )}
                                       className="inline-block whitespace-pre will-change-transform"
                                    >
                                       {char.char}
                                    </span>
                                 ))}
                              </span>

                              <span
                                 ref={setUnderlineRef(item.key)}
                                 className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white/70"
                              />
                           </span>
                        </button>

                        {index < NAV_ITEMS.length - 1 && <HeroDivider />}
                     </Fragment>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
};

export default Hero;
