"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
   widePosterVisual,
   showreelPosterVisual,
   campaignPosterVisual,
   rolloutPosterVisual,
} from "@/lib/posters";

const STORAGE_KEY = "brodevs-youtube-playlist-v1";
const CACHE_MAX_AGE_MS = 15 * 60 * 1000;

const FALLBACK_POSTERS = [
   widePosterVisual,
   showreelPosterVisual,
   campaignPosterVisual,
   rolloutPosterVisual,
];

const DEFAULT_STATE = {
   videos: [],
   nextPageToken: null,
   hasMore: true,
   isInitialLoading: true,
   isLoadingMore: false,
   error: "",
   channelTitle: "BRODEVS STUDIOS",
   source: "",
   totalLoaded: 0,
};

const runtimeCache = {
   snapshot: null,
   cachedAt: 0,
   initialPromise: null,
   morePromise: null,
};

function isFresh(timestamp) {
   return Boolean(timestamp) && Date.now() - timestamp < CACHE_MAX_AGE_MS;
}

function buildEmbedUrl(videoId) {
   const params = new URLSearchParams({
      autoplay: "0",
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
      controls: "1",
      fs: "1",
      iv_load_policy: "3",
   });

   return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function normalizeVideos(videos = [], startIndex = 0) {
   return videos
      .filter((video) => video?.id)
      .map((video, index) => ({
         ...video,
         title: video.title || "Untitled video",
         meta: video.meta || "BRODEVS STUDIOS",
         href: video.href || `https://www.youtube.com/watch?v=${video.id}`,
         embedUrl: video.embedUrl || buildEmbedUrl(video.id),
         poster:
            video.poster ||
            FALLBACK_POSTERS[(startIndex + index) % FALLBACK_POSTERS.length],
      }));
}

function mergeVideos(previousVideos = [], incomingVideos = []) {
   const seen = new Set(previousVideos.map((video) => video.id));
   const normalizedIncoming = normalizeVideos(incomingVideos, previousVideos.length).filter(
      (video) => !seen.has(video.id)
   );

   return [...previousVideos, ...normalizedIncoming];
}

function readSessionSnapshot() {
   if (typeof window === "undefined") return null;

   try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      if (!parsed?.snapshot) return null;

      return parsed;
   } catch {
      return null;
   }
}

function writeSessionSnapshot(snapshot) {
   if (typeof window === "undefined") return;

   try {
      window.sessionStorage.setItem(
         STORAGE_KEY,
         JSON.stringify({
            snapshot,
            cachedAt: Date.now(),
         })
      );
   } catch {
      // ignore storage failures
   }
}

function persistSnapshot(snapshot) {
   runtimeCache.snapshot = snapshot;
   runtimeCache.cachedAt = Date.now();
   writeSessionSnapshot(snapshot);
   return snapshot;
}

async function requestFeedPage(pageToken = "") {
   const url = pageToken
      ? `/api/youtube?pageToken=${encodeURIComponent(pageToken)}`
      : "/api/youtube";

   const response = await fetch(url, {
      method: "GET",
      headers: {
         Accept: "application/json",
      },
   });

   const data = await response.json();
   if (!response.ok) throw new Error(data?.error || "Unable to load the YouTube playlist.");
   return data;
}

function createSnapshotFromResponse(data, previousVideos = []) {
   const mergedVideos =
      previousVideos.length > 0
         ? mergeVideos(previousVideos, data?.videos || [])
         : normalizeVideos(data?.videos || []);

   return {
      videos: mergedVideos,
      nextPageToken: data?.nextPageToken || null,
      hasMore: Boolean(data?.hasMore),
      error: "",
      channelTitle: data?.channelTitle || "BRODEVS STUDIOS",
      source: data?.source || "",
      totalLoaded: mergedVideos.length,
   };
}

function getInitialState() {
   if (runtimeCache.snapshot && isFresh(runtimeCache.cachedAt)) {
      return {
         ...DEFAULT_STATE,
         ...runtimeCache.snapshot,
         isInitialLoading: false,
      };
   }

   const sessionData = readSessionSnapshot();

   if (sessionData?.snapshot && isFresh(sessionData.cachedAt)) {
      runtimeCache.snapshot = sessionData.snapshot;
      runtimeCache.cachedAt = sessionData.cachedAt || 0;

      return {
         ...DEFAULT_STATE,
         ...sessionData.snapshot,
         isInitialLoading: false,
      };
   }

   return DEFAULT_STATE;
}

export function useYouTubeFeed() {
   const [state, setState] = useState(getInitialState);
   const latestStateRef = useRef(state);
   const mountedRef = useRef(false);

   useEffect(() => {
      mountedRef.current = true;
      return () => {
         mountedRef.current = false;
      };
   }, []);

   useEffect(() => {
      latestStateRef.current = state;
   }, [state]);

   const applySnapshotToState = useCallback((snapshot) => {
      setState((previous) => ({
         ...previous,
         ...snapshot,
         isInitialLoading: false,
         isLoadingMore: false,
         error: "",
      }));
   }, []);

   const loadInitial = useCallback(async ({ force = false } = {}) => {
      const hasFreshRuntimeCache =
         runtimeCache.snapshot && isFresh(runtimeCache.cachedAt);

      if (!force && hasFreshRuntimeCache) {
         applySnapshotToState(runtimeCache.snapshot);
         return runtimeCache.snapshot;
      }

      if (runtimeCache.initialPromise) {
         return runtimeCache.initialPromise;
      }

      const shouldShowInitialLoader = latestStateRef.current.videos.length === 0;

      setState((previous) => ({
         ...previous,
         isInitialLoading: shouldShowInitialLoader,
         error: "",
      }));

      runtimeCache.initialPromise = requestFeedPage("")
         .then((data) => {
            const snapshot = persistSnapshot(createSnapshotFromResponse(data, []));
            if (mountedRef.current) {
               applySnapshotToState(snapshot);
            }
            return snapshot;
         })
         .catch((error) => {
            console.error(error);

            if (mountedRef.current) {
               setState((previous) => ({
                  ...previous,
                  isInitialLoading: false,
                  isLoadingMore: false,
                  error: error.message,
               }));
            }

            throw error;
         })
         .finally(() => {
            runtimeCache.initialPromise = null;
         });

      return runtimeCache.initialPromise;
   }, [applySnapshotToState]);

   const loadMore = useCallback(async () => {
      const current = latestStateRef.current;

      if (!current.hasMore || !current.nextPageToken) return;
      if (runtimeCache.morePromise) return runtimeCache.morePromise;

      setState((previous) => ({
         ...previous,
         isLoadingMore: true,
         error: "",
      }));

      runtimeCache.morePromise = requestFeedPage(current.nextPageToken)
         .then((data) => {
            const snapshot = persistSnapshot(
               createSnapshotFromResponse(data, current.videos)
            );

            if (mountedRef.current) {
               setState((previous) => ({
                  ...previous,
                  ...snapshot,
                  isInitialLoading: false,
                  isLoadingMore: false,
               }));
            }

            return snapshot;
         })
         .catch((error) => {
            console.error(error);

            if (mountedRef.current) {
               setState((previous) => ({
                  ...previous,
                  isLoadingMore: false,
                  error: error.message,
               }));
            }

            throw error;
         })
         .finally(() => {
            runtimeCache.morePromise = null;
         });

      return runtimeCache.morePromise;
   }, []);

   useEffect(() => {
      const hasFreshRuntimeCache =
         runtimeCache.snapshot && isFresh(runtimeCache.cachedAt);

      if (hasFreshRuntimeCache) {
         return;
      }

      const timeoutId = window.setTimeout(() => {
         loadInitial({ force: true }).catch(() => {
            // state already handles the error UI
         });
      }, 0);

      return () => window.clearTimeout(timeoutId);
   }, [loadInitial]);

   return {
      ...state,
      loadInitial,
      loadMore,
   };
}

export default useYouTubeFeed;
