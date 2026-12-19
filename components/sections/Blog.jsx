"use client";

import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import {
   campaignPosterVisual,
   portraitPosterVisual,
   widePosterVisual,
} from "@/lib/posters";

const BLOG_POSTS = [
   {
      title: "Designing for the First Click",
      category: "Journal",
      readTime: "2 min",
      poster: portraitPosterVisual,
      excerpt:
         "How clarity, hierarchy, and a strong first impression help visitors find their next step.",
   },
   {
      title: "Motion with a Purpose",
      category: "Craft",
      readTime: "3 min",
      poster: campaignPosterVisual,
      excerpt:
         "Using movement and interaction to guide attention without slowing the experience down.",
   },
   {
      title: "Built to Keep Growing",
      category: "Process",
      readTime: "2 min",
      poster: widePosterVisual,
      excerpt:
         "Planning flexible digital systems that stay coherent as content and services evolve.",
   },
];

const Blog = ({ onNavigate }) => {
   return (
      <section className="pointer-events-none flex h-full min-h-0 w-full items-center justify-center">
         <div className="pointer-events-auto mx-auto flex h-full min-h-0 w-full max-w-[1240px] flex-col">
            <SectionHeader
               title="Blog"
               onBack={() => onNavigate?.("home")}
               className="mb-4 shrink-0 sm:mb-5 lg:mb-6"
            />

            <div
               data-stage-item
               className="
                  h-[min(68vh,calc(100svh-240px))]
                  sm:h-[min(70vh,calc(100svh-248px))]
                  md:h-[min(72vh,calc(100svh-252px))]
                  lg:h-[min(73vh,calc(100svh-220px))]
                  xl:h-[min(74vh,calc(100svh-220px))]
                  2xl:h-[min(70vh,calc(100svh-220px))]
                  min-h-0 w-full overflow-hidden
                  rounded-[24px] border border-white/10 bg-black/40
                  shadow-[0_18px_60px_rgba(0,0,0,0.35)]
                  lg:rounded-[30px]
               "
            >
               <div className="flex h-full min-h-0 flex-col lg:grid lg:grid-cols-[1.02fr_0.98fr]">
                  <div className="relative shrink-0 border-b border-white/10 lg:h-full lg:min-h-0 lg:border-b-0 lg:border-r lg:border-white/10">
                     <div className="relative h-[240px] w-full sm:h-[270px] md:h-[290px] lg:h-full">
                        <img
                           src={widePosterVisual}
                           alt="Blog featured visual"
                           className="absolute inset-0 h-full w-full object-cover object-center"
                        />

                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.2)_40%,rgba(0,0,0,0.86)_100%)]" />

                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-7 xl:p-8">
                           <div className="w-full rounded-[20px] border border-white/10 bg-black/50 p-4 sm:p-5 lg:max-w-[560px] lg:rounded-[22px]">
                              <p className="text-[10px] uppercase tracking-[0.28em] text-[#0047FF]/80">
                                 Featured Note
                              </p>

                              <h2 className="mt-3 max-w-[15ch] text-[clamp(1.55rem,4vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">
                                 Ideas behind better digital experiences.
                              </h2>

                              <p className="mt-3 max-w-[54ch] text-[13px] leading-6 text-white/68 sm:text-sm sm:leading-7">
                                 Notes on web design, development, and the creative decisions
                                 that make a digital presence feel distinct.
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col">
                     <div className="shrink-0 border-b border-white/10 px-4 py-4 sm:px-5 sm:py-5 lg:px-6 xl:px-7">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/42">
                           Studio Notes
                        </p>

                        <p className="mt-2 max-w-[44ch] text-sm leading-6 text-white/56">
                           Practical ideas on design systems, interaction, and building
                           websites that work beautifully across every screen.
                        </p>
                     </div>

                     <div
                        className="
                           min-h-0 flex-1 overflow-y-auto
                           p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                           sm:p-4 lg:p-5 xl:p-6
                        "
                     >
                        <div className="space-y-3 sm:space-y-4">
                           {BLOG_POSTS.map((post) => (
                              <article
                                 key={post.title}
                                 className="
                                    rounded-[18px] border border-white/10 bg-white/[0.03]
                                    p-3 transition-all duration-300
                                    hover:border-white/20 hover:bg-white/[0.05]
                                    sm:rounded-[20px] sm:p-4
                                 "
                              >
                                 <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3 sm:grid-cols-[98px_minmax(0,1fr)] sm:gap-4 lg:grid-cols-[108px_minmax(0,1fr)]">
                                    <div className="overflow-hidden rounded-[14px] border border-white/8 bg-black/30">
                                       <img
                                          src={post.poster}
                                          alt={post.title}
                                          className="aspect-[4/5] h-full w-full object-cover"
                                       />
                                    </div>

                                    <div className="min-w-0">
                                       <div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-white/40 sm:text-[10px]">
                                          <span>{post.category}</span>
                                          <span className="h-1 w-1 rounded-full bg-white/20" />
                                          <span>{post.readTime}</span>
                                          <span className="h-1 w-1 rounded-full bg-white/20" />
                                          <span className="text-[#0047FF]/80">
                                             Coming Soon
                                          </span>
                                       </div>

                                       <h3 className="mt-2.5 text-[1rem] font-semibold leading-[1.08] text-white sm:mt-3 sm:text-[1.14rem] lg:text-[1.2rem]">
                                          {post.title}
                                       </h3>

                                       <p className="mt-2.5 text-[13px] leading-5 text-white/60 sm:mt-3 sm:text-sm sm:leading-6">
                                          {post.excerpt}
                                       </p>
                                    </div>
                                 </div>
                              </article>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Blog;
