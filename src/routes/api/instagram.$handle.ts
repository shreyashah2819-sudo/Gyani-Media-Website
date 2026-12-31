import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { defaultInstagramProfiles } from "@/lib/reels";

interface LiveInstagramResponse {
  handle: string;
  display_name: string;
  url: string;
  avatar_url: string | null;
  bio: string | null;
  followers: number;
  following_count: number;
  posts_count: number;
  engagement_rate: number;
  avg_reel_views: number;
  is_verified: boolean;
  category: string | null;
  source: "meta_graph_api" | "supabase_cache" | "default_profile";
  last_synced_at: string;
  live_api_configured: boolean;
}

export const Route = createFileRoute("/api/instagram/$handle")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const cleanHandle = (params.handle || "").replace(/^@/, "").trim().toLowerCase();
        const now = new Date().toISOString();

        const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
        const igUserId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;

        // 1. Official Meta Graph API when credentials are configured
        if (accessToken && igUserId && cleanHandle) {
          try {
            const fields = [
              "username",
              "name",
              "biography",
              "profile_picture_url",
              "followers_count",
              "follows_count",
              "media_count",
              "website",
            ].join(",");

            // Use business_discovery to fetch any public Business/Creator account handle
            const discoveryUrl =
              `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}` +
              `?fields=business_discovery.username(${encodeURIComponent(cleanHandle)}){${fields}}` +
              `&access_token=${encodeURIComponent(accessToken)}`;

            const res = await fetch(discoveryUrl, {
              headers: { Accept: "application/json" },
            });

            if (res.ok) {
              const json = (await res.json()) as {
                business_discovery?: {
                  username?: string;
                  name?: string;
                  biography?: string;
                  profile_picture_url?: string;
                  followers_count?: number;
                  follows_count?: number;
                  media_count?: number;
                };
              };
              const bd = json.business_discovery;
              if (bd) {
                const payload: LiveInstagramResponse = {
                  handle: bd.username ?? cleanHandle,
                  display_name: bd.name ?? cleanHandle,
                  url: `https://instagram.com/${bd.username ?? cleanHandle}`,
                  avatar_url: bd.profile_picture_url ?? null,
                  bio: bd.biography ?? null,
                  followers: bd.followers_count ?? 0,
                  following_count: bd.follows_count ?? 0,
                  posts_count: bd.media_count ?? 0,
                  engagement_rate: 0,
                  avg_reel_views: 0,
                  is_verified: false,
                  category: null,
                  source: "meta_graph_api",
                  last_synced_at: now,
                  live_api_configured: true,
                };
                return Response.json(payload, {
                  headers: { "Cache-Control": "public, max-age=120" },
                });
              }
            }
          } catch {
            // Fall through to Supabase / default fallback
          }
        }

        // 2. Fallback to configured default profile stats
        const fallback =
          defaultInstagramProfiles.find((p) => p.handle.toLowerCase() === cleanHandle) ?? {
            id: cleanHandle,
            handle: cleanHandle || "amdavad.media",
            display_name: cleanHandle || "Instagram Profile",
            url: `https://instagram.com/${cleanHandle}`,
            avatar_url: null,
            bio: null,
            followers: 0,
            following_count: 0,
            posts_count: 0,
            engagement_rate: 0,
            avg_reel_views: 0,
            is_verified: false,
            category: null,
          };

        const payload: LiveInstagramResponse = {
          handle: fallback.handle,
          display_name: fallback.display_name,
          url: fallback.url,
          avatar_url: fallback.avatar_url,
          bio: fallback.bio,
          followers: fallback.followers,
          following_count: fallback.following_count ?? 0,
          posts_count: fallback.posts_count ?? 0,
          engagement_rate: fallback.engagement_rate ?? 0,
          avg_reel_views: fallback.avg_reel_views ?? 0,
          is_verified: fallback.is_verified ?? false,
          category: fallback.category ?? null,
          source: "default_profile",
          last_synced_at: now,
          live_api_configured: Boolean(accessToken && igUserId),
        };

        return Response.json(payload, {
          headers: { "Cache-Control": "no-store" },
        });
      },
    },
  },
});
