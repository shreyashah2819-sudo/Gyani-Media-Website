import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Instagram,
  Radio,
  RefreshCw,
  Heart,
  MessageCircle,
  ExternalLink,
  X,
  Plus,
  Film,
  Trash2,
  Link2,
} from "lucide-react";
import { toast } from "sonner";
import type { LiveReelItem } from "@/routes/api/instagram-reels.$handle";
import {
  REEL_TYPES,
  classifyReelType,
  formatCompactNumber,
  parseVideoUrl,
  type ReelType,
} from "@/lib/reels";

interface ApiPayload {
  handle: string;
  source: "meta_graph_api" | "fallback";
  live_api_configured: boolean;
  reels: LiveReelItem[];
  fetched_at: string;
}

interface CustomReelEntry {
  id: string;
  title: string;
  url: string;
  type: ReelType;
}

const CUSTOM_GYANI_REELS_KEY = "gyani_media_typed_ig_reels_v1";

function loadCustomTypedReels(): CustomReelEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_GYANI_REELS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomTypedReels(entries: CustomReelEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CUSTOM_GYANI_REELS_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export function LiveInstagramReels({
  handle = "gyani.media",
  limit = 10,
}: {
  handle?: string;
  limit?: number;
}) {
  const cleanHandle = handle.replace(/^@/, "");
  const [liveReels, setLiveReels] = useState<LiveReelItem[]>([]);
  const [customReels, setCustomReels] = useState<CustomReelEntry[]>([]);
  const [source, setSource] = useState<"meta_graph_api" | "fallback">("fallback");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeType, setActiveType] = useState<"All" | ReelType>("All");

  const [activeReel, setActiveReel] = useState<LiveReelItem | null>(null);
  const [activeCustom, setActiveCustom] = useState<CustomReelEntry | null>(null);

  // Add Reel modal
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newType, setNewType] = useState<"auto" | ReelType>("auto");

  useEffect(() => {
    setCustomReels(loadCustomTypedReels());
  }, []);

  const load = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      try {
        const res = await fetch(
          `/api/instagram-reels/${encodeURIComponent(cleanHandle)}?limit=${limit}`,
        );
        if (!res.ok) throw new Error("Failed");
        const data = (await res.json()) as ApiPayload;
        const rows = (Array.isArray(data.reels) ? data.reels : []).map((r) => ({
          ...r,
          type: r.type || classifyReelType(r.caption),
        }));
        setLiveReels(rows);
        setSource(data.source);
      } catch {
        setLiveReels([]);
        setSource("fallback");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [cleanHandle, limit],
  );

  useEffect(() => {
    load();
    // Auto-check Instagram every 5 minutes so newly posted reels appear automatically
    const timer = window.setInterval(() => load(true), 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [load]);

  const isLive = source === "meta_graph_api" && liveReels.length > 0;
  const igReelsUrl = `https://www.instagram.com/${cleanHandle}/reels/`;

  // Combine counts across live + custom reels
  const combinedItems = useMemo(() => {
    const liveList = liveReels.map((r) => ({
      kind: "live" as const,
      id: r.id,
      type: r.type,
      live: r,
    }));
    const customList = customReels.map((c) => ({
      kind: "custom" as const,
      id: c.id,
      type: c.type,
      custom: c,
    }));
    return [...customList, ...liveList];
  }, [liveReels, customReels]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: combinedItems.length };
    for (const t of REEL_TYPES) map[t] = 0;
    for (const item of combinedItems) {
      map[item.type] = (map[item.type] || 0) + 1;
    }
    return map;
  }, [combinedItems]);

  const shown = useMemo(
    () =>
      activeType === "All"
        ? combinedItems
        : combinedItems.filter((item) => item.type === activeType),
    [combinedItems, activeType],
  );

  function handleAddCustom(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseVideoUrl(newUrl);
    if (parsed.kind === "none") {
      toast.error("Paste a valid Instagram Reel, YouTube Short, or MP4 video URL.");
      return;
    }
    const resolvedType: ReelType =
      newType === "auto" ? classifyReelType(newTitle) : newType;
    const entry: CustomReelEntry = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim() || `@${cleanHandle} Reel`,
      url: newUrl.trim(),
      type: resolvedType,
    };
    const next = [entry, ...customReels];
    setCustomReels(next);
    saveCustomTypedReels(next);
    setNewTitle("");
    setNewUrl("");
    setNewType("auto");
    setShowAdd(false);
    setActiveType(resolvedType);
    toast.success(`Added under "${resolvedType}"`);
  }

  function handleDeleteCustom(id: string) {
    const next = customReels.filter((c) => c.id !== id);
    setCustomReels(next);
    saveCustomTypedReels(next);
    toast.success("Reel removed.");
  }

  return (
    <section className="px-6 py-16 border-b border-white/10 bg-white/[0.015]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
              <Radio className="size-3.5 animate-pulse" />
              {isLive ? "Live Auto-Sorted From Instagram" : "Live Reel Showcase By Type"}
            </span>
            <h2 className="font-display text-4xl md:text-6xl uppercase mt-3 leading-none">
              <a
                href={igReelsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                @{cleanHandle}
              </a>{" "}
              Reels by Type
            </h2>
            <p className="mt-3 text-sm text-white/60 max-w-2xl">
              New reels from @{cleanHandle} are automatically categorised into{" "}
              <span className="text-white">Social Content</span>,{" "}
              <span className="text-white">Product Shoot</span>,{" "}
              <span className="text-white">Studio Production</span>, or{" "}
              <span className="text-white">Traditional Ad</span> based on their caption &amp;
              hashtags.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowAdd(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              <Plus className="size-3.5" /> Add Real Reel
            </button>
            <button
              type="button"
              onClick={() => load(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-xs font-bold uppercase tracking-widest text-white/80 hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`size-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Sync Live
            </button>
            <a
              href={igReelsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-xs font-bold uppercase tracking-widest text-white/80 hover:border-primary hover:text-primary transition-colors"
            >
              <Instagram className="size-3.5" /> @{cleanHandle}{" "}
              <ExternalLink className="size-3" />
            </a>
          </div>
        </div>

        {/* Type Filter Tabs */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 mb-8">
          {(["All", ...REEL_TYPES] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveType(t)}
              className={`px-4 py-2 border text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors inline-flex items-center gap-2 ${
                activeType === t
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-white/15 text-white/70 hover:border-primary hover:text-primary"
              }`}
            >
              <span>{t}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-sm ${
                  activeType === t
                    ? "bg-black/20 text-primary-foreground"
                    : "bg-white/10 text-white/60"
                }`}
              >
                {counts[t] ?? 0}
              </span>
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-[9/16] bg-white/5 border border-white/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty state — zero fake work */}
        {!loading && shown.length === 0 && (
          <div className="border border-dashed border-white/20 bg-white/[0.02] p-12 md:p-16 text-center">
            <Film className="size-10 text-primary/70 mx-auto mb-4" />
            <h3 className="font-display text-3xl uppercase">
              {activeType === "All"
                ? `No reels synced from @${cleanHandle} yet`
                : `No "${activeType}" reels yet`}
            </h3>
            <p className="text-sm text-white/60 mt-2 max-w-lg mx-auto">
              Connect <code className="text-primary">INSTAGRAM_ACCESS_TOKEN</code> and{" "}
              <code className="text-primary">INSTAGRAM_BUSINESS_ACCOUNT_ID</code> in{" "}
              <code className="text-white/80">.env</code> to auto-pull every new reel from{" "}
              <span className="text-white">@{cleanHandle}</span> and sort it by type — or paste
              a real reel link right now.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowAdd(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                <Plus className="size-4" /> Add Real Reel Link
              </button>
              <a
                href={igReelsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-xs font-bold uppercase tracking-widest text-white/80 hover:border-primary hover:text-primary transition-colors"
              >
                Open @{cleanHandle} <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Reels Grid */}
        {!loading && shown.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {shown.map((entry) => {
              if (entry.kind === "live") {
                const r = entry.live;
                return (
                  <article
                    key={r.id}
                    onClick={() => setActiveReel(r)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveReel(r);
                      }
                    }}
                    className="group relative aspect-[9/16] overflow-hidden bg-neutral-950 border border-white/10 hover:border-primary transition-colors cursor-pointer"
                  >
                    {r.media_url ? (
                      <video
                        src={r.media_url}
                        poster={r.thumbnail_url || undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="size-full object-cover"
                      />
                    ) : (
                      <img
                        src={r.thumbnail_url ?? ""}
                        alt={r.caption || `@${cleanHandle} reel`}
                        loading="lazy"
                        className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />
                    <div className="absolute top-3 left-3 text-[9px] uppercase tracking-widest font-bold bg-primary text-primary-foreground px-2 py-0.5">
                      {r.type}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 space-y-1.5">
                      {r.caption && (
                        <p className="text-[11px] text-white/90 line-clamp-2 leading-snug">
                          {r.caption}
                        </p>
                      )}
                      <div className="flex items-center gap-3 text-[10px] text-white/75 font-bold">
                        <span className="inline-flex items-center gap-1">
                          <Heart className="size-3 text-pink-400" />
                          {formatCompactNumber(r.like_count)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircle className="size-3 text-primary" />
                          {formatCompactNumber(r.comments_count)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              }

              const c = entry.custom;
              const parsed = parseVideoUrl(c.url);
              return (
                <article
                  key={c.id}
                  onClick={() => setActiveCustom(c)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveCustom(c);
                    }
                  }}
                  className="group relative aspect-[9/16] overflow-hidden bg-neutral-950 border border-white/15 hover:border-primary transition-colors cursor-pointer"
                >
                  {parsed.kind === "direct" ? (
                    <video
                      src={parsed.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="size-full object-cover"
                    />
                  ) : parsed.embedUrl ? (
                    <iframe
                      src={parsed.embedUrl}
                      title={c.title}
                      scrolling="no"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      className="size-full border-0"
                    />
                  ) : null}

                  <div className="absolute top-3 left-3 text-[9px] uppercase tracking-widest font-bold bg-primary text-primary-foreground px-2 py-0.5 pointer-events-none">
                    {c.type}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCustom(c.id);
                    }}
                    title="Remove reel"
                    className="absolute top-3 right-3 size-8 bg-black/80 hover:bg-red-600 text-white grid place-items-center border border-white/20 transition-colors"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                  {parsed.kind !== "instagram" && (
                    <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                      <div className="font-display text-lg uppercase leading-tight truncate">
                        {c.title}
                      </div>
                      <div className="text-[10px] text-white/60">@{cleanHandle}</div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Live API Reel Lightbox */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveReel(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md bg-neutral-950 border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {activeReel.type}
                </div>
                <div className="text-xs text-white/60">@{cleanHandle}</div>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="size-9 border border-white/15 grid place-items-center text-white/70 hover:text-white hover:border-primary"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="aspect-[9/14] max-h-[68vh] w-full bg-black flex items-center justify-center">
              {activeReel.media_url ? (
                <video
                  src={activeReel.media_url}
                  poster={activeReel.thumbnail_url || undefined}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="size-full object-contain"
                />
              ) : (
                <img
                  src={activeReel.thumbnail_url ?? ""}
                  alt={activeReel.caption}
                  className="size-full object-contain"
                />
              )}
            </div>
            <div className="px-5 py-4 border-t border-white/10 space-y-3">
              {activeReel.caption && (
                <p className="text-xs text-white/80 line-clamp-3">{activeReel.caption}</p>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-white/70 font-bold">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="size-4 text-pink-400" />
                    {activeReel.like_count.toLocaleString("en-IN")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="size-4 text-primary" />
                    {activeReel.comments_count.toLocaleString("en-IN")}
                  </span>
                </div>
                <a
                  href={activeReel.permalink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-white"
                >
                  Open on Instagram <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Reel Lightbox */}
      {activeCustom && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCustom(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md bg-neutral-950 border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {activeCustom.type}
                </div>
                <div className="font-display text-2xl uppercase leading-none mt-0.5">
                  {activeCustom.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveCustom(null)}
                className="size-9 border border-white/15 grid place-items-center text-white/70 hover:text-white hover:border-primary"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="aspect-[9/14] max-h-[68vh] w-full bg-black">
              {(() => {
                const parsed = parseVideoUrl(activeCustom.url);
                if (parsed.kind === "direct") {
                  return (
                    <video
                      src={parsed.src}
                      autoPlay
                      loop
                      controls
                      playsInline
                      className="size-full object-contain"
                    />
                  );
                }
                if (parsed.embedUrl) {
                  return (
                    <iframe
                      src={parsed.embedUrl}
                      title={activeCustom.title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  );
                }
                return null;
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Add Real Reel Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAdd(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-lg bg-neutral-950 border border-white/15 p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  @{cleanHandle}
                </div>
                <h3 className="font-display text-3xl uppercase mt-1">
                  Add a Real Reel
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="size-9 border border-white/15 grid place-items-center text-white/60 hover:text-white hover:border-primary"
              >
                <X className="size-4" />
              </button>
            </div>
            <form onSubmit={handleAddCustom} className="mt-5 space-y-4">
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-white/55 font-bold mb-1.5 block">
                  Reel Title / Caption *
                </span>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  placeholder="e.g. Jewellery product shoot for Diwali"
                  className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-white/55 font-bold mb-1.5 block">
                  Reel Type
                </span>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as "auto" | ReelType)}
                  className="w-full bg-neutral-900 border border-white/15 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                >
                  <option value="auto">
                    Auto-detect from title ({classifyReelType(newTitle)})
                  </option>
                  {REEL_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-widest text-white/55 font-bold mb-1.5 block">
                  Instagram Reel, YouTube Short, or MP4 URL *
                </span>
                <div className="relative">
                  <Link2 className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    required
                    placeholder="https://www.instagram.com/reel/..."
                    className="w-full bg-white/5 border border-white/15 pl-9 pr-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              </label>
              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-5 py-2.5 border border-white/15 text-xs font-bold uppercase tracking-widest hover:border-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                >
                  Add Reel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
