import { useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  Film,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { parseVideoUrl } from "@/lib/reels";

export interface PortfolioDisplayItem {
  id: string;
  title: string;
  tag: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  description?: string | null;
  isLocal?: boolean;
}

export function ReelCard({
  item,
  offset = false,
  onOpen,
  onRemoveLocal,
}: {
  item: PortfolioDisplayItem;
  offset?: boolean;
  onOpen: (item: PortfolioDisplayItem) => void;
  onRemoveLocal?: (id: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  const parsed = parseVideoUrl(item.videoUrl);
  const hasReel = parsed.kind !== "none";

  function toggleMute(e: React.MouseEvent) {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  }

  function togglePlay(e: React.MouseEvent) {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  }

  return (
    <article className={`group ${offset ? "lg:mt-16" : ""}`}>
      <div
        onClick={() => onOpen(item)}
        className="aspect-[4/5] overflow-hidden bg-neutral-900 relative cursor-pointer border border-white/10 group-hover:border-primary/60 transition-colors"
      >
        {parsed.kind === "direct" ? (
          <video
            ref={videoRef}
            src={parsed.src}
            poster={item.imageUrl || undefined}
            autoPlay
            loop
            muted={muted}
            playsInline
            className="size-full object-cover"
          />
        ) : parsed.kind === "youtube" && parsed.embedUrl ? (
          <iframe
            src={parsed.embedUrl}
            title={item.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            className="size-full border-0 pointer-events-none scale-[1.15]"
          />
        ) : parsed.kind === "instagram" && parsed.embedUrl ? (
          item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="size-full relative bg-neutral-950">
              <iframe
                src={parsed.embedUrl}
                title={item.title}
                scrolling="no"
                className="size-full border-0"
              />
            </div>
          )
        ) : (
          <img
            src={item.imageUrl ?? ""}
            alt={item.title}
            width={1200}
            height={1500}
            loading="lazy"
            className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.15em] bg-primary text-primary-foreground px-2 py-1 font-bold">
            {item.tag}
          </span>
          {hasReel && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.15em] bg-black/80 text-white px-2 py-1 font-bold border border-white/20">
              <Film className="size-3 text-primary" /> Reel
            </span>
          )}
        </div>

        {/* Delete button for local draft reels */}
        {item.isLocal && onRemoveLocal && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemoveLocal(item.id);
            }}
            title="Remove added reel"
            className="absolute top-4 right-4 size-9 bg-black/80 hover:bg-red-600 text-white grid place-items-center border border-white/20 transition-colors"
          >
            <Trash2 className="size-4" />
          </button>
        )}

        {/* Direct video overlay controls */}
        {parsed.kind === "direct" && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={paused ? "Play reel" : "Pause reel"}
                className="size-9 bg-black/80 text-white border border-white/20 grid place-items-center hover:border-primary hover:text-primary transition-colors"
              >
                {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute reel" : "Mute reel"}
                className="size-9 bg-black/80 text-white border border-white/20 grid place-items-center hover:border-primary hover:text-primary transition-colors"
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
            <span className="size-9 bg-black/80 text-white border border-white/20 grid place-items-center">
              <Maximize2 className="size-4" />
            </span>
          </div>
        )}

        {/* Play indicator for Instagram/YouTube reels */}
        {(parsed.kind === "instagram" || parsed.kind === "youtube") && item.imageUrl && (
          <div className="absolute inset-0 bg-black/25 group-hover:bg-black/45 transition-colors grid place-items-center pointer-events-none">
            <div className="size-16 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-xl group-hover:scale-110 transition-transform">
              <Play className="size-7 fill-current ml-0.5" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-2xl uppercase truncate">{item.title}</h3>
          {item.description && (
            <p className="text-xs text-white/50 mt-1 line-clamp-2">{item.description}</p>
          )}
        </div>
        <span className="text-[10px] uppercase tracking-widest text-white/40 mt-1.5 shrink-0">
          {hasReel ? "Running Reel" : item.tag}
        </span>
      </div>
    </article>
  );
}

export function ReelLightbox({
  item,
  onClose,
}: {
  item: PortfolioDisplayItem | null;
  onClose: () => void;
}) {
  if (!item) return null;
  const parsed = parseVideoUrl(item.videoUrl);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative w-full max-w-lg bg-neutral-950 border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-widest text-primary font-bold">
              {item.tag}
            </div>
            <h3 className="font-display text-2xl uppercase truncate">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="size-9 border border-white/15 grid place-items-center text-white/70 hover:text-white hover:border-primary transition-colors shrink-0"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="aspect-[9/14] max-h-[72vh] w-full bg-black flex items-center justify-center">
          {parsed.kind === "direct" ? (
            <video
              src={parsed.src}
              poster={item.imageUrl || undefined}
              autoPlay
              loop
              controls
              playsInline
              className="size-full object-contain"
            />
          ) : parsed.embedUrl ? (
            <iframe
              src={parsed.embedUrl}
              title={item.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="size-full border-0"
            />
          ) : (
            <img
              src={item.imageUrl ?? ""}
              alt={item.title}
              className="size-full object-contain"
            />
          )}
        </div>

        {(item.description || parsed.src) && (
          <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between gap-4">
            <p className="text-xs text-white/65 line-clamp-2 flex-1">
              {item.description || "Gyani Media featured showcase."}
            </p>
            {parsed.src && !parsed.src.startsWith("blob:") && (
              <a
                href={parsed.src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-primary hover:text-white shrink-0"
              >
                Open <ExternalLink className="size-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
