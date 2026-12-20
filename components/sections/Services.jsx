"use client";

import React from "react";
import {
   ArrowUpRight,
   Bot,
   Box,
   Code2,
   FileText,
   Gauge,
   LayoutTemplate,
   LifeBuoy,
   Plug2,
   Server,
   ShoppingCart,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const SERVICES = [
   { title: "UI/UX Design", description: "Modern, intuitive, and user-focused digital interfaces.", icon: LayoutTemplate },
   { title: "Web Design & Development", description: "Custom, responsive websites tailored to your business.", icon: Code2 },
   { title: "Full-Stack Development", description: "Scalable web applications, dashboards, and backend systems.", icon: Server },
   { title: "E-commerce Solutions", description: "Online stores, marketplaces, checkout systems, and payment integrations.", icon: ShoppingCart },
   { title: "3D & Creative Experiences", description: "Immersive 3D websites, interactive animations, and motion design.", icon: Box },
   { title: "AI & Automation", description: "AI-powered chatbots, workflow automation, and intelligent integrations.", icon: Bot },
   { title: "CMS Development", description: "Flexible content management systems and custom headless CMS solutions.", icon: FileText },
   { title: "API & System Integration", description: "Seamless connections with third-party platforms, CRMs, and business tools.", icon: Plug2 },
   { title: "SEO & Performance Optimization", description: "Faster, search-friendly, and optimized web experiences.", icon: Gauge },
   { title: "Website Maintenance & Support", description: "Ongoing updates, bug fixes, security improvements, and technical support.", icon: LifeBuoy },
];

function ServicesArtwork() {
   return (
      <svg aria-hidden="true" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice"
         className="absolute inset-0 h-full w-full">
         <defs>
            <linearGradient id="services-bg" x1="0" y1="0" x2="1" y2="1">
               <stop offset="0" stopColor="#020614" />
               <stop offset="0.55" stopColor="#061b58" />
               <stop offset="1" stopColor="#01030b" />
            </linearGradient>
            <radialGradient id="services-glow">
               <stop stopColor="#0047FF" stopOpacity="0.65" />
               <stop offset="1" stopColor="#0047FF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="services-panel" x1="0" y1="0" x2="1" y2="1">
               <stop stopColor="#152a64" />
               <stop offset="1" stopColor="#071023" />
            </linearGradient>
            <pattern id="services-grid" width="40" height="40" patternUnits="userSpaceOnUse">
               <path d="M40 0H0V40" fill="none" stroke="#ffffff" strokeOpacity="0.065" />
            </pattern>
         </defs>
         <rect width="900" height="900" fill="url(#services-bg)" />
         <rect width="900" height="900" fill="url(#services-grid)" />
         <circle cx="690" cy="160" r="330" fill="url(#services-glow)" />
         <g transform="translate(130 105) rotate(-8 320 290)">
            <rect x="0" y="0" width="650" height="530" rx="26" fill="#020611" stroke="#4e73ca" strokeOpacity="0.7" strokeWidth="2" />
            <rect x="18" y="18" width="614" height="494" rx="18" fill="url(#services-panel)" stroke="#ffffff" strokeOpacity="0.13" />
            <path d="M18 77H632" stroke="#ffffff" strokeOpacity="0.17" />
            <circle cx="51" cy="48" r="7" fill="#0047FF" />
            <circle cx="75" cy="48" r="7" fill="#ffffff" fillOpacity="0.32" />
            <circle cx="99" cy="48" r="7" fill="#ffffff" fillOpacity="0.18" />
            <rect x="50" y="115" width="126" height="18" rx="9" fill="#ffffff" fillOpacity="0.72" />
            <rect x="50" y="148" width="90" height="9" rx="4.5" fill="#ffffff" fillOpacity="0.24" />
            <rect x="50" y="212" width="94" height="10" rx="5" fill="#0047FF" fillOpacity="0.9" />
            <rect x="50" y="240" width="112" height="10" rx="5" fill="#ffffff" fillOpacity="0.22" />
            <rect x="50" y="268" width="76" height="10" rx="5" fill="#ffffff" fillOpacity="0.22" />
            <rect x="50" y="296" width="105" height="10" rx="5" fill="#ffffff" fillOpacity="0.22" />
            <rect x="50" y="444" width="96" height="28" rx="14" fill="#0047FF" />
            <rect x="211" y="112" width="383" height="228" rx="16" fill="#07112b" stroke="#477cff" strokeOpacity="0.48" />
            <path d="M239 298C283 263 302 280 338 226S403 244 438 182 507 224 563 141" fill="none" stroke="#0047FF" strokeWidth="9" strokeLinecap="round" />
            <path d="M239 298C283 263 302 280 338 226S403 244 438 182 507 224 563 141" fill="none" stroke="#8eb1ff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="338" cy="226" r="10" fill="#ffffff" stroke="#0047FF" strokeWidth="5" />
            <circle cx="438" cy="182" r="10" fill="#ffffff" stroke="#0047FF" strokeWidth="5" />
            <circle cx="563" cy="141" r="10" fill="#ffffff" stroke="#0047FF" strokeWidth="5" />
            <rect x="211" y="368" width="112" height="103" rx="14" fill="#0a183a" stroke="#ffffff" strokeOpacity="0.15" />
            <rect x="344" y="368" width="112" height="103" rx="14" fill="#0a183a" stroke="#ffffff" strokeOpacity="0.15" />
            <rect x="477" y="368" width="117" height="103" rx="14" fill="#0a183a" stroke="#ffffff" strokeOpacity="0.15" />
            <circle cx="267" cy="410" r="19" fill="#0047FF" fillOpacity="0.85" />
            <path d="M382 422l18-25 18 25z" fill="none" stroke="#79a0ff" strokeWidth="5" strokeLinejoin="round" />
            <path d="M528 397h20v27h-20z" fill="none" stroke="#79a0ff" strokeWidth="5" />
         </g>
         <g fill="#0047FF" opacity="0.8">
            <circle cx="76" cy="153" r="5" /><circle cx="800" cy="580" r="7" /><circle cx="745" cy="64" r="4" />
         </g>
      </svg>
   );
}

const Services = ({ onNavigate }) => {
   return (
      <section id="services" className="pointer-events-none flex h-full min-h-0 w-full items-center justify-center">
         <div className="pointer-events-auto mx-auto flex h-full min-h-0 w-full max-w-[1240px] flex-col">
            <SectionHeader title="Services" onBack={() => onNavigate?.("home")}
               className="mb-4 shrink-0 sm:mb-5 lg:mb-6" />

            <div data-stage-item className="
               h-[min(76svh,calc(100svh-154px))]
               sm:h-[min(73svh,calc(100svh-210px))]
               md:h-[min(72vh,calc(100svh-252px))]
               lg:h-[min(73vh,calc(100svh-220px))]
               xl:h-[min(74vh,calc(100svh-220px))]
               2xl:h-[min(70vh,calc(100svh-220px))]
               min-h-0 w-full overflow-hidden rounded-[24px] border border-white/10 bg-black/40
               shadow-[0_18px_60px_rgba(0,0,0,0.35)] lg:rounded-[30px]">
               <div className="flex h-full min-h-0 flex-col lg:grid lg:grid-cols-[1.02fr_0.98fr]">
                  <div className="relative shrink-0 border-b border-white/10 lg:h-full lg:min-h-0 lg:border-b-0 lg:border-r lg:border-white/10">
                     <div className="relative h-[240px] w-full sm:h-[270px] md:h-[290px] lg:h-full">
                        <ServicesArtwork />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.2)_40%,rgba(0,0,0,0.86)_100%)]" />
                        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 lg:p-7 xl:p-8">
                           <div className="w-full rounded-[20px] border border-white/10 bg-black/60 p-3 backdrop-blur-sm sm:p-5 lg:max-w-[560px] lg:rounded-[22px]">
                              <p className="text-[10px] uppercase tracking-[0.28em] text-[#0047FF]">What we create</p>
                              <h2 className="mt-2 max-w-[26ch] text-[clamp(1.2rem,2.7vw,2.65rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:mt-3">
                                 We build digital experiences that move your business forward.
                              </h2>
                              <p className="mt-2 max-w-[54ch] text-[11px] leading-[1.45] text-white/75 sm:mt-3 sm:text-sm sm:leading-6">
                                 From creative design to full-stack development, we turn ideas into immersive, functional, and scalable digital solutions.
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col bg-[#030713]">
                     <div className="shrink-0 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-5 lg:px-6 xl:px-7">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/45">Our Services</p>
                        <p className="mt-1.5 max-w-[44ch] text-xs leading-5 text-white/65 sm:mt-2 sm:text-sm sm:leading-6">
                           From first concept to ongoing support, find the right expertise for your next move.
                        </p>
                     </div>

                     <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y
                        p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:p-4 lg:p-5 xl:p-6"
                        aria-label="BRODEVS STUDIOS services">
                        <ol className="space-y-3 sm:space-y-4">
                           {SERVICES.map((service, index) => {
                              const Icon = service.icon;
                              return (
                                 <li key={service.title} className="rounded-[18px] border border-white/10 bg-white/[0.03]
                                    p-3 transition-all duration-300 hover:border-[#0047FF]/50 hover:bg-white/[0.05]
                                    sm:rounded-[20px] sm:p-4">
                                    <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3 sm:grid-cols-[98px_minmax(0,1fr)] sm:gap-4 lg:grid-cols-[108px_minmax(0,1fr)]">
                                       <div aria-hidden="true" className="relative isolate aspect-[4/5] overflow-hidden rounded-[14px]
                                          border border-[#0047FF]/25 bg-[linear-gradient(145deg,#0d1b48,#030713_70%)]">
                                          <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-[#0047FF]/25 blur-2xl" />
                                          <div className="absolute inset-2 rounded-[10px] border border-white/10" />
                                          <div className="absolute left-0 right-0 top-1/2 h-px bg-[#0047FF]/20" />
                                          <div className="absolute bottom-0 top-0 left-1/2 w-px bg-[#0047FF]/20" />
                                          <Icon size={38} strokeWidth={1.5} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#85a6ff] drop-shadow-[0_0_12px_rgba(0,71,255,0.75)] sm:size-11" />
                                       </div>

                                       <div className="min-w-0 self-center">
                                          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#7fa2ff] sm:text-[10px]">
                                             Service {String(index + 1).padStart(2, "0")}
                                          </p>
                                          <h3 className="mt-2 text-[1rem] font-semibold leading-[1.15] text-white sm:mt-2.5 sm:text-[1.14rem] lg:text-[1.2rem]">
                                             {service.title}
                                          </h3>
                                          <p className="mt-2 text-[12px] leading-5 text-white/65 sm:mt-2.5 sm:text-sm sm:leading-6">
                                             {service.description}
                                          </p>
                                       </div>
                                    </div>
                                 </li>
                              );
                           })}
                        </ol>
                        <button type="button" onClick={() => onNavigate?.("contact")}
                           className="mt-4 flex w-full items-center justify-between gap-3 rounded-[18px] border border-[#0047FF]
                              bg-[#0047FF] px-4 py-4 text-left text-sm font-semibold text-white transition-all duration-300
                              hover:bg-[#0039cc] hover:shadow-[0_0_24px_rgba(0,71,255,0.35)]
                              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                           <span>Let&apos;s Build Something Together</span>
                           <ArrowUpRight size={20} aria-hidden="true" className="shrink-0" />
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Services;
