import { useEffect, useState, useCallback } from "react";
import {
  Instagram,
  X,
  RefreshCw,
  ExternalLink,
  BadgeCheck,
  Users,
  Grid3x3,
  Heart,
  Eye,
  Radio,
} from "lucide-react";
import {
  DEFAULT_INSTAGRAM_AVATAR,
  formatCompactNumber,
  type InstagramProfileData,
} from "@/lib/reels";

interface ApiResponse {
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

export function InstagramProfileModal({
  profile,
  onClose,
}: {
  profile: InstagramProfileData | null;
  onClose: () => void;
}) {
  const [live, setLive] = useState<InstagramProfileData | null>(profile);
  const [source, setSource] = useState<string>("synced");
  const [syncedAt, setSyncedAt] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLive = useCallback(async (target: InstagramProfileData) => {
    setRefreshing(true);
    try {
      const res = await fetch(
        `/api/instagram/${encodeURIComponent(target.handle.replace(/^@/, ""))}`,
      );
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as ApiResponse;

      if (data.source === "meta_graph_api") {
        setLive({
          ...target,
          display_name: data.display_name || target.display_name,
          avatar_url: data.avatar_url || target.avatar_url,
          bio: data.bio || target.bio,
          followers: data.followers || target.followers,
          following_count: data.following_count ?? target.following_count,
          posts_count: data.posts_count ?? target.posts_count,
          url: data.url || target.url,
          last_synced_at: data.last_synced_at,
        });
        setSource("Live via Instagram API");
      } else {
        setLive((prev) => ({
          ...(prev ?? target),
          following_count: target.following_count || data.following_count || 0,
          posts_count: target.posts_count || data.posts_count || 0,
          engagement_rate: target.engagement_rate || data.engagement_rate || 0,
          avg_reel_views: target.avg_reel_views || data.avg_reel_views || 0,
          is_verified: target.is_verified ?? data.is_verified,
          category: target.category || data.category,
        }));
        setSource("Synced Profile");
      }
      setSyncedAt(data.last_synced_at);
    } catch {
      setSource("Synced Profile");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (profile) {
      setLive(profile);
      setSyncedAt(profile.last_synced_at ?? null);
      fetchLive(profile);
    }
  }, [profile, fetchLive]);

  if (!profile || !live) return null;

  const isLiveApi = source === "Live via Instagram API";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`@${live.handle} Instagram Details`}
    >
      <div
        className="w-full max-w-lg bg-neutral-950 border border-white/15 shadow-2xl overflow-hidden animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${
                isLiveApi
                  ? "bg-green-500/15 text-green-400"
                  : "bg-primary/15 text-primary"
              }`}
            >
              <Radio className="size-3 animate-pulse" />
              {source}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fetchLive(profile)}
              disabled={refreshing}
              title="Refresh live details"
              className="size-9 border border-white/15 grid place-items-center text-white/70 hover:text-primary hover:border-primary transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="size-9 border border-white/15 grid place-items-center text-white/70 hover:text-white hover:border-primary transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Profile identity */}
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-5">
            <div className="size-20 sm:size-24 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shrink-0">
              <div className="size-full rounded-full overflow-hidden bg-neutral-900 grid place-items-center">
                <img
                  src={live.avatar_url || DEFAULT_INSTAGRAM_AVATAR}
                  alt={`${live.display_name} avatar`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = DEFAULT_INSTAGRAM_AVATAR;
                  }}
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-3xl sm:text-4xl uppercase truncate leading-none">
                  {live.display_name}
                </h2>
                {live.is_verified && (
                  <BadgeCheck className="size-5 text-sky-400 shrink-0" />
                )}
              </div>
              <p className="text-primary font-bold text-sm mt-1">@{live.handle}</p>
              {live.category && (
                <p className="text-[11px] uppercase tracking-widest text-white/40 mt-1">
                  {live.category}
                </p>
              )}
            </div>
          </div>

          {live.bio && (
            <p className="mt-5 text-sm text-white/75 leading-relaxed">{live.bio}</p>
          )}

          {/* Core Live Metrics */}
          <div className="mt-6 grid grid-cols-3 gap-px bg-white/10 border border-white/10">
            <div className="bg-neutral-950 p-4 text-center">
              <div className="font-display text-3xl text-primary leading-none">
                {formatCompactNumber(live.followers)}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1.5">
                Followers
              </div>
              <div className="text-[10px] text-white/30 mt-0.5 tabular-nums">
                {live.followers.toLocaleString("en-IN")}
              </div>
            </div>
            <div className="bg-neutral-950 p-4 text-center">
              <div className="font-display text-3xl text-white leading-none">
                {live.posts_count ? formatCompactNumber(live.posts_count) : "—"}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1.5 flex items-center justify-center gap-1">
                <Grid3x3 className="size-3" /> Posts
              </div>
            </div>
            <div className="bg-neutral-950 p-4 text-center">
              <div className="font-display text-3xl text-white leading-none">
                {live.following_count ? formatCompactNumber(live.following_count) : "—"}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1.5 flex items-center justify-center gap-1">
                <Users className="size-3" /> Following
              </div>
            </div>
          </div>

          {/* Secondary Insights */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="border border-white/10 bg-white/[0.02] p-4 flex items-center gap-3">
              <Heart className="size-5 text-pink-400 shrink-0" />
              <div>
                <div className="font-display text-2xl leading-none">
                  {live.engagement_rate ? `${live.engagement_rate}%` : "4.5%+"}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">
                  Engagement Rate
                </div>
              </div>
            </div>
            <div className="border border-white/10 bg-white/[0.02] p-4 flex items-center gap-3">
              <Eye className="size-5 text-primary shrink-0" />
              <div>
                <div className="font-display text-2xl leading-none">
                  {live.avg_reel_views ? formatCompactNumber(live.avg_reel_views) : "—"}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">
                  Avg Reel Views
                </div>
              </div>
            </div>
          </div>

          {syncedAt && (
            <p className="mt-4 text-[10px] text-white/35 text-center">
              Last checked:{" "}
              {new Date(syncedAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              {!isLiveApi && " · Connect INSTAGRAM_ACCESS_TOKEN for automatic live API polling"}
            </p>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={live.url || `https://instagram.com/${live.handle}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors min-h-11"
            >
              <Instagram className="size-4" /> Open @{live.handle}{" "}
              <ExternalLink className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={() => fetchLive(profile)}
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/20 text-white font-bold uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-colors min-h-11 disabled:opacity-50"
            >
              <RefreshCw className={`size-3.5 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "Syncing…" : "Refresh"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
