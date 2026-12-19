"use client";

import React, { useEffect, useRef, useState } from "react";
import { Html } from "@react-three/drei";

let apiPromise;

function loadPlayerApi() {
   if (window.YT?.Player) return Promise.resolve(window.YT);
   if (apiPromise) return apiPromise;
   apiPromise = new Promise((resolve, reject) => {
      const timeoutId = window.setTimeout(() => reject(new Error("YouTube player timed out.")), 12000);
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
         previousReady?.();
         window.clearTimeout(timeoutId);
         resolve(window.YT);
      };
      let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!script) {
         script = document.createElement("script");
         script.src = "https://www.youtube.com/iframe_api";
         script.async = true;
         document.head.appendChild(script);
      }
      script.addEventListener("error", () => {
         window.clearTimeout(timeoutId);
         reject(new Error("YouTube player could not load."));
      }, { once: true });
   }).catch((error) => {
      apiPromise = null;
      throw error;
   });
   return apiPromise;
}

const MonitorVideoEmbed = React.memo(function MonitorVideoEmbed({ selectedVideo }) {
   const mountRef = useRef(null);
   const playerRef = useRef(null);
   const playerReadyRef = useRef(false);
   const requestedIdRef = useRef(selectedVideo?.id || "");
   const [readyId, setReadyId] = useState("");
   const [errorId, setErrorId] = useState("");
   const videoId = selectedVideo?.id || "";
   const isFrameReady = Boolean(videoId) && readyId === videoId;
   const hasPlayerError = Boolean(videoId) && errorId === videoId;

   useEffect(() => () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      playerReadyRef.current = false;
   }, []);

   useEffect(() => {
      requestedIdRef.current = videoId;
      if (!videoId) return;
      if (playerRef.current) {
         if (playerReadyRef.current) playerRef.current.loadVideoById(videoId);
         return;
      }
      let cancelled = false;
      loadPlayerApi().then((YT) => {
         if (cancelled || !mountRef.current || playerRef.current) return;
         const element = document.createElement("div");
         mountRef.current.appendChild(element);
         playerRef.current = new YT.Player(element, {
            width: "1600", height: "900", videoId,
            playerVars: { autoplay: 0, controls: 1, playsinline: 1, rel: 0, origin: window.location.origin },
            events: {
               onReady: (event) => {
                  playerReadyRef.current = true;
                  const iframe = event.target.getIframe();
                  iframe.title = selectedVideo?.title || "Selected YouTube video";
                  iframe.style.width = "100%";
                  iframe.style.height = "100%";
                  iframe.style.border = "0";
                  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                  iframe.referrerPolicy = "strict-origin-when-cross-origin";
                  iframe.allowFullscreen = true;
                  if (requestedIdRef.current !== videoId) event.target.loadVideoById(requestedIdRef.current);
                  else event.target.cueVideoById(videoId);
                  setReadyId(requestedIdRef.current);
               },
               onStateChange: (event) => {
                  if (event.data >= 0) setReadyId(requestedIdRef.current);
               },
               onError: () => setErrorId(requestedIdRef.current),
            },
         });
      }).catch(() => { if (!cancelled) setErrorId(videoId); });
      return () => { cancelled = true; };
   }, [videoId, selectedVideo?.title]);

   return (
      <group position={[-4.41, 1.01, -0.14]} rotation={[0, -0.15, 0]}>
         <Html transform position={[-0.01, 0, 0.022]} scale={0.03} occlude={false} zIndexRange={[3000, 0]}
            style={{ pointerEvents: "auto", touchAction: "auto", userSelect: "none" }}>
            <div style={{ width: "1690px", height: "740px", overflow: "hidden", pointerEvents: "auto",
               backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "translateZ(0)",
               contain: "layout paint size", boxShadow: "0 0 0 10px rgba(0,0,0,0.8), 0 30px 80px rgba(0,0,0,0.45)" }}>
               {videoId ? (
                  <div style={{ position: "relative", width: "100%", height: "100%", transform: "scaleX(-1)",
                     transformOrigin: "center center", background: "#000" }}>
                     <div style={{ position: "absolute", inset: 0,
                        backgroundImage: selectedVideo?.poster ? `url(${selectedVideo.poster})` : "none",
                        backgroundPosition: "center", backgroundSize: "cover", filter: "blur(10px)",
                        opacity: isFrameReady ? 0 : 0.9, transform: "scale(1.04)",
                        transition: "opacity 280ms ease", pointerEvents: "none" }} />
                     <div style={{ position: "absolute", inset: 0,
                        background: "radial-gradient(circle at center, rgba(255,255,255,0.04), rgba(0,0,0,0.78) 72%)",
                        opacity: isFrameReady ? 0 : 1, transition: "opacity 280ms ease", pointerEvents: "none" }} />
                     <div ref={mountRef} style={{ display: "block", width: "100%", height: "100%", background: "#000",
                        pointerEvents: "auto", opacity: isFrameReady ? 1 : 0,
                        transform: isFrameReady ? "scale(1)" : "scale(1.012)", transformOrigin: "center center",
                        transition: "opacity 280ms ease, transform 420ms cubic-bezier(0.22,1,0.36,1)" }} />
                     {hasPlayerError && <div role="status" style={{ position: "absolute", inset: 0, display: "grid",
                        placeItems: "center", color: "#fff", background: "#000", fontFamily: "Inter, sans-serif",
                        fontSize: "22px", textAlign: "center", padding: "40px" }}>
                        This video is unavailable. Choose another from the list.
                     </div>}
                  </div>
               ) : (
                  <div style={{ display: "grid", height: "100%", width: "100%", placeItems: "center",
                     transform: "scaleX(-1)", background: "radial-gradient(circle at center, rgba(255,255,255,0.06), rgba(0,0,0,1) 65%)",
                     color: "rgba(255,255,255,0.6)",
                     fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
                     fontSize: "18px", fontWeight: 600, letterSpacing: "0.28em", textTransform: "uppercase" }}>
                     Select a video
                  </div>
               )}
            </div>
         </Html>
      </group>
   );
}, (prevProps, nextProps) => {
   const prev = prevProps.selectedVideo;
   const next = nextProps.selectedVideo;
   return prev?.id === next?.id && prev?.poster === next?.poster && prev?.title === next?.title;
});

export default MonitorVideoEmbed;
