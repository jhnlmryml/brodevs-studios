import { NextResponse } from "next/server";

export const runtime = "nodejs";

const PAGE_SIZE = 8;
const CACHE_TTL_MS = 15 * 60 * 1000;
const pageCache = new Map();
const pendingPages = new Map();

function json(data, status = 200) {
   return NextResponse.json(data, {
      status,
      headers: {
         "Cache-Control": status === 200
            ? "public, s-maxage=900, stale-while-revalidate=3600"
            : "no-store",
      },
   });
}

async function youtubeRequest(resource, params, apiKey) {
   const url = new URL(`https://www.googleapis.com/youtube/v3/${resource}`);
   for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, String(value));
   }
   url.searchParams.set("key", apiKey);

   const response = await fetch(url, {
      signal: AbortSignal.timeout(10000),
      next: { revalidate: 900 },
   });

   if (!response.ok) {
      const error = new Error("YouTube request failed");
      error.status = response.status;
      throw error;
   }

   return response.json();
}

async function fetchPage(playlistId, pageToken, apiKey) {
   const playlist = await youtubeRequest("playlistItems", {
      part: "snippet,contentDetails",
      playlistId,
      maxResults: PAGE_SIZE,
      pageToken,
   }, apiKey);

   const items = (playlist.items || []).filter((item) => {
      const title = item.snippet?.title;
      return item.contentDetails?.videoId && title !== "Private video" && title !== "Deleted video";
   });
   const ids = items.map((item) => item.contentDetails.videoId);
   const details = ids.length
      ? await youtubeRequest("videos", { part: "snippet,status", id: ids.join(",") }, apiKey)
      : { items: [] };
   const detailsById = new Map((details.items || []).map((item) => [item.id, item]));

   const videos = items.flatMap((item) => {
      const id = item.contentDetails.videoId;
      const video = detailsById.get(id);
      if (!video || video.status?.embeddable === false || video.status?.privacyStatus === "private") {
         return [];
      }
      const snippet = video.snippet || item.snippet || {};
      const thumbnails = snippet.thumbnails || item.snippet?.thumbnails || {};
      return [{
         id,
         title: snippet.title || item.snippet?.title || "Untitled video",
         poster: thumbnails.maxres?.url || thumbnails.standard?.url || thumbnails.high?.url || thumbnails.medium?.url || thumbnails.default?.url || "",
         meta: snippet.channelTitle || "BRODEVS STUDIOS",
         publishedAt: item.contentDetails?.videoPublishedAt || snippet.publishedAt || "",
         href: `https://www.youtube.com/watch?v=${id}`,
      }];
   });

   return {
      videos,
      nextPageToken: playlist.nextPageToken || null,
      hasMore: Boolean(playlist.nextPageToken),
      channelTitle: "BRODEVS STUDIOS",
      source: "playlist",
      totalLoaded: videos.length,
   };
}

export async function GET(request) {
   const apiKey = process.env.YOUTUBE_API_KEY;
   const playlistId = process.env.YOUTUBE_PLAYLIST_ID;
   if (!apiKey || !playlistId) {
      return json({ error: "YouTube playlist is not configured." }, 503);
   }

   const pageToken = new URL(request.url).searchParams.get("pageToken") || "";
   if (pageToken.length > 512 || !/^[A-Za-z0-9_\-]*$/.test(pageToken)) {
      return json({ error: "Invalid page token." }, 400);
   }

   const cacheKey = `${playlistId}:${pageToken}`;
   const cached = pageCache.get(cacheKey);
   if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return json(cached.data);
   }

   try {
      let pending = pendingPages.get(cacheKey);
      if (!pending) {
         pending = fetchPage(playlistId, pageToken, apiKey);
         pendingPages.set(cacheKey, pending);
      }
      const data = await pending;
      pageCache.set(cacheKey, { data, timestamp: Date.now() });
      if (pageCache.size > 100) pageCache.delete(pageCache.keys().next().value);
      return json(data);
   } catch (error) {
      console.error("YouTube playlist request failed", { status: error.status || "network" });
      if (error.status === 404) return json({ error: "YouTube playlist was not found." }, 404);
      if (error.status === 403) return json({ error: "YouTube playlist is currently unavailable." }, 503);
      return json({ error: "Unable to load videos right now." }, 502);
   } finally {
      pendingPages.delete(cacheKey);
   }
}
