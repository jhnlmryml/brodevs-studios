"use client";

import React, { useEffect, useRef } from "react";
import { Youtube } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import {VideoCard} from "@/components/elements/VideoCard";

const INITIAL_SKELETON_COUNT = 6;
const OBSERVER_ROOT_MARGIN = "0px 0px 280px 0px";

const Work = ({
                 selectedVideo,
                 onVideoSelect,
                 onNavigate,
                 youtubeFeed,
                 onLoadMore,
              }) => {
   const feedRef = useRef(null);
   const sentinelRef = useRef(null);
   const observerRef = useRef(null);

   const {
      videos = [],
      isInitialLoading = true,
      isLoadingMore = false,
      hasMore = true,
      error = "",
   } = youtubeFeed || {};

   useEffect(() => {
      if (!selectedVideo && videos.length > 0) {
         onVideoSelect?.(videos[0]);
      }
   }, [videos, selectedVideo, onVideoSelect]);

   useEffect(() => {
      const feedEl = feedRef.current;
      const sentinelEl = sentinelRef.current;

      if (!feedEl || !sentinelEl) return;
      if (!hasMore || isInitialLoading || !onLoadMore) return;

      observerRef.current?.disconnect();

      observerRef.current = new IntersectionObserver(
         (entries) => {
            const entry = entries[0];

            if (!entry?.isIntersecting) return;
            onLoadMore()?.catch(() => {});
         },
         {
            root: feedEl,
            rootMargin: OBSERVER_ROOT_MARGIN,
            threshold: 0.01,
         }
      );

      observerRef.current.observe(sentinelEl);

      return () => {
         observerRef.current?.disconnect();
      };
   }, [hasMore, isInitialLoading, onLoadMore, videos.length]);

   return (
      <section
         id="work"
         className="
            pointer-events-none
            flex min-h-[100svh] w-full
            items-end justify-center
            px-4 pb-[150px] pt-[18svh]
            sm:px-6 sm:pb-[140px] sm:pt-[16svh]
            md:px-8 md:pb-[148px] md:pt-[12svh]
            lg:min-h-[calc(100vh-180px)]
            lg:items-center lg:justify-end
            lg:px-0 lg:pb-0 lg:pt-20
         "
      >
         <div
            className="
               pointer-events-auto
               w-full max-w-[680px]
               sm:max-w-[720px]
               md:max-w-[760px]
               lg:ml-auto lg:max-w-[760px]
               lg:-translate-y-8
               xl:-translate-y-10
            "
         >
            <SectionHeader title="Work" onBack={() => onNavigate?.("home")} />

            <div
               data-stage-item
               className="
                  relative overflow-hidden
                  rounded-[22px] border border-white/10
                  bg-black/45
                  shadow-[0_18px_60px_rgba(0,0,0,0.35)]
                  backdrop-blur-2xl
                  sm:rounded-[26px]
                  lg:rounded-[28px]
               "
            >
               <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.04] to-transparent" />
               <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

               <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-3 py-3 sm:px-4 sm:py-3.5">
                  <div className="min-w-0">
                     <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[12px]">
                        BRODEVS STUDIOS
                     </p>

                     <p className="mt-1 truncate text-[9px] uppercase tracking-[0.22em] text-white/45 sm:text-[10px]">
                        {selectedVideo?.title
                           ? `Now playing · ${selectedVideo.title}`
                           : videos.length > 0
                              ? `${videos.length} ready`
                              : "Playlist videos"}
                     </p>
                  </div>

                  {videos.length > 0 && <div className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-white/60">
                     <div className="flex items-center gap-2">
                        <Youtube size={14} className="sm:size-4" />
                        <span className="text-[9px] uppercase tracking-[0.22em] sm:text-[10px]">
                           YouTube
                        </span>
                     </div>
                  </div>}
               </div>

               <div
                  ref={feedRef}
                  aria-busy={isInitialLoading || isLoadingMore}
                  className="
                     relative overflow-y-auto overscroll-contain
                     max-h-[38svh]
                     min-h-[37svh]
                     p-2.5 pb-3
                     touch-pan-y
                     [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                     sm:max-h-[40svh] sm:p-3 sm:pb-4
                     md:max-h-[43svh]
                     lg:max-h-[56vh]
                  "
                  style={{
                     contentVisibility: "auto",
                     containIntrinsicSize: "720px",
                  }}
               >
                  <div className="space-y-2.5 sm:space-y-3">
                     {isInitialLoading &&
                        Array.from({ length: INITIAL_SKELETON_COUNT }).map((_, index) => (
                           <div
                              key={index}
                              className="
                                 grid w-full grid-cols-[84px_minmax(0,1fr)]
                                 items-center gap-3
                                 rounded-[16px] border border-white/10 bg-black/20
                                 px-2.5 py-2.5
                                 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-4 sm:rounded-[18px] sm:px-3 sm:py-3
                                 lg:grid-cols-[120px_minmax(0,1fr)] lg:rounded-[20px]
                              "
                           >
                              <div className="aspect-video w-full animate-pulse rounded-[12px] bg-white/10" />
                              <div className="min-w-0">
                                 <div className="h-4 w-4/5 animate-pulse rounded bg-white/10" />
                                 <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-white/10" />
                              </div>
                           </div>
                        ))}

                     {!isInitialLoading &&
                        videos.map((video) => (
                           <VideoCard
                              key={video.id}
                              video={video}
                              isActive={selectedVideo?.id === video.id}
                              onSelect={onVideoSelect}
                           />
                        ))}

                     <div ref={sentinelRef} className="h-8 w-full" />

                     {!isInitialLoading && error && (
                        <div className="px-1 py-2 text-left text-[10px] uppercase tracking-[0.22em] text-[#0047FF]/70" role="status">
                           <span>{error}</span>
                           <button type="button" className="ml-3 underline underline-offset-4"
                              onClick={() => {
                                 const retry = videos.length
                                    ? onLoadMore?.()
                                    : youtubeFeed?.loadInitial?.({ force: true });
                                 retry?.catch(() => {});
                              }}>
                              Retry
                           </button>
                        </div>
                     )}

                     {!isInitialLoading && !error && isLoadingMore && (
                        <div className="px-1 py-2 text-left text-[9px] uppercase tracking-[0.22em] text-white/35 sm:text-[10px]">
                           Loading more videos...
                        </div>
                     )}

                     {/*{!isInitialLoading && !error && !hasMore && videos.length > 0 && (*/}
                     {/*   <div className="px-1 py-2 text-left text-[9px] uppercase tracking-[0.22em] text-white/25 sm:text-[10px]">*/}
                     {/*      End of video list*/}
                     {/*   </div>*/}
                     {/*)}*/}

                     {!isInitialLoading && !error && videos.length === 0 && (
                        <div className="px-1 py-2 text-left text-[9px] uppercase tracking-[0.22em] text-white/25 sm:text-[10px]">
                           No videos are available in this playlist yet.
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Work;








// "use client";
//
// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { Play, Youtube } from "lucide-react";
// import {
//    widePosterVisual,
//    showreelPosterVisual,
//    campaignPosterVisual,
//    rolloutPosterVisual,
// } from "@/lib/posters";
// import SectionHeader from "@/components/ui/SectionHeader";
//
// const FALLBACK_POSTERS = [
//    widePosterVisual,
//    showreelPosterVisual,
//    campaignPosterVisual,
//    rolloutPosterVisual,
// ];
//
// const INITIAL_SKELETON_COUNT = 3;
// const OBSERVER_ROOT_MARGIN = "0px 0px 360px 0px";
//
// const buildEmbedUrl = (videoId) => {
//    const params = new URLSearchParams({
//       autoplay: "0",
//       rel: "0",
//       modestbranding: "1",
//       playsinline: "1",
//       controls: "1",
//       fs: "1",
//       iv_load_policy: "3",
//    });
//
//    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
// };
//
// const Work = ({ selectedVideo, onVideoSelect, onNavigate }) => {
//    const feedRef = useRef(null);
//    const sentinelRef = useRef(null);
//    const observerRef = useRef(null);
//    const isFetchingRef = useRef(false);
//    const hasMoreRef = useRef(true);
//
//    const [selectedVideos, setSelectedVideos] = useState([]);
//    const [nextPageToken, setNextPageToken] = useState(null);
//    const [hasMore, setHasMore] = useState(true);
//    const [isInitialLoading, setIsInitialLoading] = useState(true);
//    const [isLoadingMore, setIsLoadingMore] = useState(false);
//    const [error, setError] = useState("");
//
//    const mergeVideos = useCallback((prevVideos, newVideos) => {
//       const existingIds = new Set(prevVideos.map((video) => video.id));
//
//       const normalizedNewVideos = (newVideos || [])
//          .filter((video) => video?.id && !existingIds.has(video.id))
//          .map((video, index) => ({
//             ...video,
//             href: video.href || `https://www.youtube.com/watch?v=${video.id}`,
//             embedUrl: video.embedUrl || buildEmbedUrl(video.id),
//             poster:
//                video.poster ||
//                FALLBACK_POSTERS[
//                (prevVideos.length + index) % FALLBACK_POSTERS.length
//                   ],
//             title: video.title || "Untitled video",
//             meta: video.meta || "BRODEVS STUDIOS",
//          }));
//
//       return [...prevVideos, ...normalizedNewVideos];
//    }, []);
//
//    const loadVideos = useCallback(
//       async ({ pageToken = "", initial = false } = {}) => {
//          if (isFetchingRef.current) return;
//          if (!initial && !hasMoreRef.current) return;
//
//          isFetchingRef.current = true;
//          setError("");
//
//          if (initial) {
//             setIsInitialLoading(true);
//          } else {
//             setIsLoadingMore(true);
//          }
//
//          try {
//             const url = pageToken
//                ? `/api/youtube?pageToken=${encodeURIComponent(pageToken)}`
//                : "/api/youtube";
//
//             const response = await fetch(url, {
//                method: "GET",
//                cache: "no-store",
//             });
//
//             if (!response.ok) {
//                throw new Error("Failed to fetch YouTube videos.");
//             }
//
//             const data = await response.json();
//             const incomingVideos = data?.videos || [];
//             const incomingHasMore = Boolean(data?.hasMore);
//             const incomingNextPageToken = data?.nextPageToken || null;
//
//             setSelectedVideos((prev) => mergeVideos(prev, incomingVideos));
//             setNextPageToken(incomingNextPageToken);
//             setHasMore(incomingHasMore);
//             hasMoreRef.current = incomingHasMore;
//          } catch (err) {
//             console.error(err);
//             setError("Unable to load the YouTube feed right now.");
//          } finally {
//             isFetchingRef.current = false;
//             setIsInitialLoading(false);
//             setIsLoadingMore(false);
//          }
//       },
//       [mergeVideos]
//    );
//
//    useEffect(() => {
//       loadVideos({ initial: true });
//
//       return () => {
//          observerRef.current?.disconnect();
//       };
//    }, [loadVideos]);
//
//    useEffect(() => {
//       if (!selectedVideo && selectedVideos.length > 0) {
//          onVideoSelect?.(selectedVideos[0]);
//       }
//    }, [selectedVideos, selectedVideo, onVideoSelect]);
//
//    useEffect(() => {
//       const feedEl = feedRef.current;
//       const sentinelEl = sentinelRef.current;
//
//       if (!feedEl || !sentinelEl) return;
//
//       observerRef.current?.disconnect();
//
//       observerRef.current = new IntersectionObserver(
//          (entries) => {
//             const firstEntry = entries[0];
//
//             if (!firstEntry?.isIntersecting) return;
//             if (isFetchingRef.current) return;
//             if (!hasMoreRef.current) return;
//
//             loadVideos({ pageToken: nextPageToken || "" });
//          },
//          {
//             root: feedEl,
//             rootMargin: OBSERVER_ROOT_MARGIN,
//             threshold: 0.01,
//          }
//       );
//
//       observerRef.current.observe(sentinelEl);
//
//       return () => {
//          observerRef.current?.disconnect();
//       };
//    }, [nextPageToken, loadVideos]);
//
//    return (
//       <section
//          id="work"
//          className="
//             pointer-events-none
//             flex min-h-[100svh] w-full
//             items-end justify-center
//             px-4 pb-[150px] pt-[18svh]
//             sm:px-6 sm:pb-[140px] sm:pt-[16svh]
//             md:px-8 md:pb-[148px] md:pt-[12svh]
//             lg:min-h-[calc(100vh-180px)]
//             lg:items-center lg:justify-end
//             lg:px-0 lg:pb-0 lg:pt-20
//          "
//       >
//          <div
//             className="
//                pointer-events-auto
//                w-full max-w-[680px]
//                sm:max-w-[720px]
//                md:max-w-[760px]
//                lg:ml-auto lg:max-w-[760px]
//                lg:-translate-y-8
//                xl:-translate-y-10
//             "
//          >
//             <SectionHeader
//                title="Work"
//                onBack={() => onNavigate?.("home")}
//             />
//
//             <div
//                data-stage-item
//                className="
//                   relative overflow-hidden
//                   rounded-[22px] border border-white/10
//                   bg-black/45
//                   shadow-[0_18px_60px_rgba(0,0,0,0.35)]
//                   backdrop-blur-2xl
//                   sm:rounded-[26px]
//                   lg:rounded-[28px]
//                "
//             >
//                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.04] to-transparent" />
//                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
//
//                <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-3 py-3 sm:px-4 sm:py-3.5">
//                   <div className="min-w-0">
//                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[12px]">
//                         BRODEVS STUDIOS
//                      </p>
//
//                      <p className="mt-1 truncate text-[9px] uppercase tracking-[0.22em] text-white/45 sm:text-[10px]">
//                         {selectedVideo?.title
//                            ? `Now playing · ${selectedVideo.title}`
//                            : `${selectedVideos.length} loaded`}
//                      </p>
//                   </div>
//
//                   <div className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-white/60">
//                      <div className="flex items-center gap-2">
//                         <Youtube size={14} className="sm:size-4" />
//                         <span className="text-[9px] uppercase tracking-[0.22em] sm:text-[10px]">
//                            YouTube
//                         </span>
//                      </div>
//                   </div>
//                </div>
//
//                <div
//                   ref={feedRef}
//                   className="
//                      relative overflow-y-auto overscroll-contain
//                      max-h-[38svh]
//                      p-2.5 pb-3
//                      touch-pan-y
//                      [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
//                      sm:max-h-[40svh] sm:p-3 sm:pb-4
//                      md:max-h-[43svh]
//                      lg:max-h-[56vh]
//                   "
//                >
//                   <div className="space-y-2.5 sm:space-y-3">
//                      {isInitialLoading &&
//                         Array.from({ length: INITIAL_SKELETON_COUNT }).map(
//                            (_, index) => (
//                               <div
//                                  key={index}
//                                  className="
//                                     grid w-full grid-cols-[84px_minmax(0,1fr)]
//                                     items-center gap-3
//                                     rounded-[16px] border border-white/10 bg-black/20
//                                     px-2.5 py-2.5
//                                     sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-4 sm:rounded-[18px] sm:px-3 sm:py-3
//                                     lg:grid-cols-[120px_minmax(0,1fr)] lg:rounded-[20px]
//                                  "
//                               >
//                                  <div className="aspect-video w-full animate-pulse rounded-[12px] bg-white/10" />
//                                  <div className="min-w-0">
//                                     <div className="h-4 w-4/5 animate-pulse rounded bg-white/10" />
//                                     <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-white/10" />
//                                  </div>
//                               </div>
//                            )
//                         )}
//
//                      {!isInitialLoading &&
//                         selectedVideos.map((video) => {
//                            const isActive = selectedVideo?.id === video.id;
//
//                            return (
//                               <button
//                                  key={video.id}
//                                  type="button"
//                                  onClick={() => onVideoSelect?.(video)}
//                                  aria-pressed={isActive}
//                                  className={`
//                                     group grid w-full
//                                     grid-cols-[84px_minmax(0,1fr)_auto]
//                                     items-center gap-3
//                                     rounded-[16px] border
//                                     px-2.5 py-2.5 text-left
//                                     transition-[transform,border-color,background-color,box-shadow]
//                                     duration-300
//                                     sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-4 sm:rounded-[18px] sm:px-3 sm:py-3
//                                     lg:grid-cols-[120px_minmax(0,1fr)_auto] lg:rounded-[20px]
//                                     ${
//                                     isActive
//                                        ? "border-[#0047FF]/40 bg-white/[0.06] shadow-[0_0_0_1px_rgba(0,71,255,0.12)]"
//                                        : "border-white/10 bg-black/20 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.04]"
//                                  }
//                                  `}
//                               >
//                                  <img
//                                     src={video.poster}
//                                     alt={video.title}
//                                     loading="lazy"
//                                     className="aspect-video w-full rounded-[12px] object-cover sm:rounded-[13px] lg:rounded-[14px]"
//                                  />
//
//                                  <div className="min-w-0">
//                                     <p className="line-clamp-2 text-[12px] font-medium leading-tight text-white sm:text-sm lg:text-base">
//                                        {video.title}
//                                     </p>
//
//                                     <p className="mt-1 truncate text-[9px] uppercase tracking-[0.2em] text-white/45 sm:text-[10px] lg:text-[11px]">
//                                        {video.meta}
//                                     </p>
//                                  </div>
//
//                                  <div className="flex shrink-0 items-center justify-end">
//                                     {isActive ? (
//                                        <span className="rounded-full border border-[#0047FF]/25 bg-[#0047FF]/10 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.2em] text-[#0047FF] sm:px-3 sm:text-[10px]">
//                                           Playing
//                                        </span>
//                                     ) : (
//                                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/55 transition-all duration-300 group-hover:border-white/20 group-hover:text-white">
//                                           <Play size={14} fill="currentColor" />
//                                        </span>
//                                     )}
//                                  </div>
//                               </button>
//                            );
//                         })}
//
//                      <div ref={sentinelRef} className="h-8 w-full" />
//
//                      {!isInitialLoading && error && (
//                         <div className="px-1 py-2 text-left text-[10px] uppercase tracking-[0.22em] text-[#0047FF]/70">
//                            {error}
//                         </div>
//                      )}
//
//                      {!isInitialLoading && !error && isLoadingMore && (
//                         <div className="px-1 py-2 text-left text-[9px] uppercase tracking-[0.22em] text-white/35 sm:text-[10px]">
//                            Loading more videos...
//                         </div>
//                      )}
//
//                      {!isInitialLoading &&
//                         !error &&
//                         !hasMore &&
//                         selectedVideos.length > 0 && (
//                            <div className="px-1 py-2 text-left text-[9px] uppercase tracking-[0.22em] text-white/25 sm:text-[10px]">
//                               End of video list
//                            </div>
//                         )}
//
//                      {!isInitialLoading &&
//                         !error &&
//                         selectedVideos.length === 0 && (
//                            <div className="px-1 py-2 text-left text-[9px] uppercase tracking-[0.22em] text-white/25 sm:text-[10px]">
//                               No videos found
//                            </div>
//                         )}
//                   </div>
//                </div>
//             </div>
//          </div>
//       </section>
//    );
// };
//
// export default Work;
