import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { classifyReelType, type ReelType } from "@/lib/reels";

export interface LiveReelItem {
  id: string;
  caption: string;
  type: ReelType;
  media_url: string | null;
  thumbnail_url: string | null;
  permalink: string;
  timestamp: string;
  like_count: number;
  comments_count: number;
}

interface ReelsApiResponse {
  handle: string;
  source: "meta_graph_api" | "fallback";
  live_api_configured: boolean;
  reels: LiveReelItem[];
  fetched_at: string;
}

export const Route = createFileRoute("/api/instagram-reels/$handle")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const cleanHandle = (params.handle || "gyani.media")
          .replace(/^@/, "")
          .trim()
          .toLowerCase();
        const urlObj = new URL(request.url);
        const rawLimit = Number(urlObj.searchParams.get("limit") || "5");
        const limit = Math.min(Math.max(Number.isFinite(rawLimit) ? rawLimit : 5, 1), 12);
        const now = new Date().toISOString();

        const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
        const igUserId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;

        if (accessToken && igUserId && cleanHandle) {
          try {
            // Request extra media items so we still get up to `limit` Reels/Videos
            const mediaFields = [
              "id",
              "caption",
              "media_type",
              "media_product_type",
              "media_url",
              "thumbnail_url",
              "permalink",
              "timestamp",
              "like_count",
              "comments_count",
            ].join(",");

            const discoveryUrl =
              `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}` +
              `?fields=business_discovery.username(${encodeURIComponent(cleanHandle)}){media.limit(20){${mediaFields}}}` +
              `&access_token=${encodeURIComponent(accessToken)}`;

            const res = await fetch(discoveryUrl, {
              headers: { Accept: "application/json" },
            });

            if (res.ok) {
              const json = (await res.json()) as {
                business_discovery?: {
                  media?: {
                    data?: Array<{
                      id: string;
                      caption?: string;
                      media_type?: string;
                      media_product_type?: string;
                      media_url?: string;
                      thumbnail_url?: string;
                      permalink?: string;
                      timestamp?: string;
                      like_count?: number;
                      comments_count?: number;
                    }>;
                  };
                };
              };

              const rawMedia = json.business_discovery?.media?.data ?? [];
              const reels: LiveReelItem[] = rawMedia
                .filter(
                  (m) =>
                    m.media_product_type === "REELS" || m.media_type === "VIDEO",
                )
                .slice(0, limit)
                .map((m) => ({
                  id: m.id,
                  caption: m.caption ?? "",
                  type: classifyReelType(m.caption),
                  media_url: m.media_url ?? null,
                  thumbnail_url: m.thumbnail_url ?? null,
                  permalink:
                    m.permalink ?? `https://www.instagram.com/${cleanHandle}/reels/`,
                  timestamp: m.timestamp ?? now,
                  like_count: m.like_count ?? 0,
                  comments_count: m.comments_count ?? 0,
                }));

              const payload: ReelsApiResponse = {
                handle: cleanHandle,
                source: "meta_graph_api",
                live_api_configured: true,
                reels,
                fetched_at: now,
              };

              return Response.json(payload, {
                headers: { "Cache-Control": "public, max-age=120" },
              });
            }
          } catch {
            // Fall through to fallback response
          }
        }

        const fallback: ReelsApiResponse = {
          handle: cleanHandle,
          source: "fallback",
          live_api_configured: Boolean(accessToken && igUserId),
          reels: [],
          fetched_at: now,
        };

        return Response.json(fallback, {
          headers: { "Cache-Control": "no-store" },
        });
      },
    },
  },
});
