"use client";

import React, {
   useCallback,
   useEffect,
   useMemo,
   useRef,
   useState,
} from "react";
import gsap from "gsap";
import Footer from "@/components/layout/Footer";
import BookingModal from "@/components/ui/BookingModal";
import useYouTubeFeed from "@/hooks/useYouTubeFeed";
import { SiteLoader } from "@/components/elements/SiteLoader";
import { BackgroundCanvas } from "@/components/elements/BackgroundCanvas";
import { StageView } from "@/components/elements/StageView";

export default function Home() {
   const rootRef = useRef(null);
   const revealTlRef = useRef(null);
   const hasAnimatedOutRef = useRef(false);

   const [activeSection, setActiveSection] = useState("home");
   const [bookingOpen, setBookingOpen] = useState(false);
   const [selectedVideo, setSelectedVideo] = useState(null);

   const [windowReady, setWindowReady] = useState(false);
   const [logoReady, setLogoReady] = useState(false);
   const [sceneReady, setSceneReady] = useState(false);

   const [siteRevealed, setSiteRevealed] = useState(false);
   const [loaderDone, setLoaderDone] = useState(false);

   const youtubeFeed = useYouTubeFeed();

   const resolvedSelectedVideo = useMemo(() => {
      const videos = youtubeFeed.videos || [];

      if (videos.length === 0) return null;
      if (!selectedVideo?.id) return videos[0];

      return videos.find((video) => video.id === selectedVideo.id) || videos[0];
   }, [selectedVideo, youtubeFeed.videos]);

   const isLoaderReady = windowReady && logoReady && sceneReady;

   const handleOpenBooking = useCallback(() => {
      setBookingOpen(true);
   }, []);

   const handleCloseBooking = useCallback(() => {
      setBookingOpen(false);
   }, []);

   const handleLogoReady = useCallback(() => {
      setLogoReady(true);
   }, []);

   const handleSceneReady = useCallback(() => {
      setSceneReady(true);
   }, []);

   const handleVideoSelect = useCallback((video) => {
      setSelectedVideo(video);
   }, []);

   const handleLoaderComplete = useCallback(() => {
      if (hasAnimatedOutRef.current) return;
      if (!rootRef.current) return;

      hasAnimatedOutRef.current = true;
      setSiteRevealed(true);

      document.body.style.overflow = "hidden";

      if (revealTlRef.current) {
         revealTlRef.current.kill();
         revealTlRef.current = null;
      }

      const tl = gsap.timeline({
         defaults: {
            ease: "expo.inOut",
         },
         onComplete: () => {
            setLoaderDone(true);
            document.body.style.overflow = "";
         },
      });

      tl
         .set(".js-page-shell", { autoAlpha: 1, visibility: "visible" }, 0)
         .to(
            ".js-loader-status",
            {
               autoAlpha: 0,
               y: -18,
               duration: 0.3,
            },
            0
         )
         .to(
            ".js-loader-curtain-top",
            {
               yPercent: -100,
               duration: 1.05,
            },
            0.1
         )
         .to(
            ".js-loader-curtain-bottom",
            {
               yPercent: 100,
               duration: 1.05,
            },
            0.1
         )
         .to(
            ".js-site-loader",
            {
               autoAlpha: 0,
               duration: 0.18,
            },
            "-=0.18"
         );

      revealTlRef.current = tl;
   }, []);

   useEffect(() => {
      const done = () => setWindowReady(true);

      if (document.readyState === "complete") {
         done();
      } else {
         window.addEventListener("load", done, { once: true });
      }

      return () => {
         window.removeEventListener("load", done);
      };
   }, []);

   useEffect(() => {
      return () => {
         revealTlRef.current?.kill();
         document.body.style.overflow = "";
      };
   }, []);

   return (
      <div
         ref={rootRef}
         className="relative h-screen overflow-hidden bg-[#050505] text-white"
      >
         {!loaderDone && (
            <SiteLoader
               isReady={isLoaderReady}
               onComplete={handleLoaderComplete}
            />
         )}

         <BackgroundCanvas
            activeSection={activeSection}
            onSceneReady={handleSceneReady}
            selectedVideo={resolvedSelectedVideo}
         />

         <main className="js-page-shell pointer-events-none invisible relative z-10 opacity-0">
            <StageView
               activeSection={activeSection}
               onNavigate={setActiveSection}
               onOpenBooking={handleOpenBooking}
               onLogoReady={handleLogoReady}
               isRevealed={siteRevealed}
               selectedVideo={resolvedSelectedVideo}
               onVideoSelect={handleVideoSelect}
               youtubeFeed={youtubeFeed}
               onLoadMoreVideos={youtubeFeed.loadMore}
            />

            <Footer onOpenBooking={handleOpenBooking} />
         </main>

         <BookingModal isOpen={bookingOpen} onClose={handleCloseBooking} />
      </div>
   );
}









// "use client";
//
// import React, {
//    useCallback,
//    useEffect,
//    useMemo,
//    useRef,
//    useState,
// } from "react";
// import gsap from "gsap";
// import Footer from "@/components/layout/Footer";
// import BookingModal from "@/components/ui/BookingModal";
// import useYouTubeFeed from "@/hooks/useYouTubeFeed";
// import {SiteLoader} from "@/components/elements/SiteLoader";
// import {BackgroundCanvas} from "@/components/elements/BackgroundCanvas";
// import {StageView} from "@/components/elements/StageView";
//
//
// export default function Home() {
//    const rootRef = useRef(null);
//    const revealedRef = useRef(false);
//
//    const [activeSection, setActiveSection] = useState("home");
//    const [bookingOpen, setBookingOpen] = useState(false);
//    const [selectedVideo, setSelectedVideo] = useState(null);
//
//    const [windowReady, setWindowReady] = useState(false);
//    const [logoReady, setLogoReady] = useState(false);
//    const [sceneReady, setSceneReady] = useState(false);
//    const [siteRevealed, setSiteRevealed] = useState(false);
//
//    const youtubeFeed = useYouTubeFeed();
//
//    const resolvedSelectedVideo = useMemo(() => {
//       const videos = youtubeFeed.videos || [];
//
//       if (videos.length === 0) return null;
//       if (!selectedVideo?.id) return videos[0];
//
//       return videos.find((video) => video.id === selectedVideo.id) || videos[0];
//    }, [selectedVideo, youtubeFeed.videos]);
//
//    const handleOpenBooking = useCallback(() => {
//       setBookingOpen(true);
//    }, []);
//
//    const handleCloseBooking = useCallback(() => {
//       setBookingOpen(false);
//    }, []);
//
//    const handleLogoReady = useCallback(() => {
//       setLogoReady(true);
//    }, []);
//
//    const handleSceneReady = useCallback(() => {
//       setSceneReady(true);
//    }, []);
//
//    const handleVideoSelect = useCallback((video) => {
//       setSelectedVideo(video);
//    }, []);
//
//    useEffect(() => {
//       const done = () => setWindowReady(true);
//
//       if (document.readyState === "complete") {
//          done();
//       } else {
//          window.addEventListener("load", done, { once: true });
//       }
//
//       return () => {
//          window.removeEventListener("load", done);
//       };
//    }, []);
//
//    useEffect(() => {
//       if (
//          !windowReady ||
//          !logoReady ||
//          !sceneReady ||
//          !rootRef.current ||
//          revealedRef.current
//       ) {
//          return;
//       }
//
//       revealedRef.current = true;
//       document.body.style.overflow = "hidden";
//
//       const master = gsap.timeline({
//          defaults: { ease: "expo.inOut" },
//          onComplete: () => {
//             document.body.style.overflow = "";
//          },
//       });
//
//       master
//          .set(".js-page-shell", { autoAlpha: 1, visibility: "visible" })
//          .call(() => setSiteRevealed(true), null, 0.04)
//          .to(".js-loader-status", { autoAlpha: 0, y: -18, duration: 0.35 }, 0)
//          .to(".js-loader-curtain-top", { yPercent: -100, duration: 1.2 }, 0.12)
//          .to(".js-loader-curtain-bottom", { yPercent: 100, duration: 1.2 }, 0.12)
//          .to(".js-site-loader", { autoAlpha: 0, duration: 0.2 }, "-=0.18");
//
//       return () => {
//          master.kill();
//          document.body.style.overflow = "";
//       };
//    }, [windowReady, logoReady, sceneReady]);
//
//    return (
//       <div
//          ref={rootRef}
//          className="relative h-screen overflow-hidden bg-[#050505] text-white"
//       >
//          <SiteLoader />
//
//          <BackgroundCanvas
//             activeSection={activeSection}
//             onSceneReady={handleSceneReady}
//             selectedVideo={resolvedSelectedVideo}
//          />
//
//          <main className="js-page-shell pointer-events-none invisible relative z-10 opacity-0">
//             <StageView
//                activeSection={activeSection}
//                onNavigate={setActiveSection}
//                onOpenBooking={handleOpenBooking}
//                onLogoReady={handleLogoReady}
//                isRevealed={siteRevealed}
//                selectedVideo={resolvedSelectedVideo}
//                onVideoSelect={handleVideoSelect}
//                youtubeFeed={youtubeFeed}
//                onLoadMoreVideos={youtubeFeed.loadMore}
//             />
//
//             <Footer onOpenBooking={handleOpenBooking} />
//          </main>
//
//          <BookingModal isOpen={bookingOpen} onClose={handleCloseBooking} />
//       </div>
//    );
// }
//
//
