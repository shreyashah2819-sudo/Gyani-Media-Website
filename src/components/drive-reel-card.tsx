import { useRef, useState } from "react";
import { Play, Volume2, VolumeX, ExternalLink, X, Maximize2 } from "lucide-react";
import type { DriveWorkItem } from "@/lib/drive-portfolio";

export function DriveReelCard({
  item,
  onOpen,
  aspect = "aspect-[9/16]",
}: {
  item: DriveWorkItem;
  onOpen: (item: DriveWorkItem) => void;
  aspect?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [hasLoadedVideo, setHasLoadedVideo] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [streamError, setStreamError] = useState(false);

  function handleMouseEnter() {
    setHovered(true);
    setHasLoadedVideo(true);
    const el = videoRef.current;
    if (el && !streamError) {
      el.muted = muted;
      el.play()
        .then(() => setPlaying(true))
        .catch(() => {
          // If browser blocks unmuted autoplay on hover, fall back to muted
          el.muted = true;
          setMuted(true);
          el.play()
            .then(() => setPlaying(true))
            .catch(() => {});
        });
    }
  }

  function handleMouseLeave() {
    setHovered(false);
    const el = videoRef.current;
    if (el) {
      el.pause();
      setPlaying(false);
    }
  }

  function toggleAudio(e: React.MouseEvent) {
    e.stopPropagation();
    const nextMuted = !muted;
    setMuted(nextMuted);
    const el = videoRef.current;
    if (el) {
      el.muted = nextMuted;
      if (!nextMuted && el.paused) {
        el.play()
          .then(() => setPlaying(true))
          .catch(() => {});
      }
    }
  }

  return (
    <article
      className="group relative cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(item)}
    >
      <div
        className={`${aspect} overflow-hidden bg-neutral-950 relative border border-white/12 transition-all duration-500 ease-out group-hover:border-primary group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_48px_-20px_rgba(245,197,66,0.4)]`}
      >
        {/* Thumbnail shown before hover & as poster */}
        <img
          src={item.thumbnailUrl}
          alt={item.title}
          loading="lazy"
          className={`size-full object-cover transition-transform duration-700 ease-out ${
            hovered ? "scale-105" : "scale-100"
          }`}
        />

        {/* Video mounted lazily on first hover so the 63-reel page stays instant */}
        {hasLoadedVideo && !streamError && (
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.thumbnailUrl}
            autoPlay={hovered}
            loop
            muted={muted}
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setStreamError(true)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
              hovered && playing ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Gradient legibility overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35 pointer-events-none" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.14em] bg-primary text-primary-foreground px-2 py-0.5 font-bold pointer-events-none">
          {item.category}
        </div>

        {/* Live playing indicator on hover */}
        {hovered && playing && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-black/75 border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-widest font-bold text-white pointer-events-none">
            <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
            Playing
          </div>
        )}

        {/* Center Play icon before hover */}
        {!playing && (
          <div className="absolute inset-0 grid place-items-center pointer-events-none transition-opacity duration-300">
            <div className="size-12 rounded-full bg-black/60 border border-white/30 backdrop-blur-sm grid place-items-center text-white group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
              <Play className="size-5 fill-current ml-0.5" />
            </div>
          </div>
        )}

        {/* Bottom title + Audio ON/OFF toggle */}
        <div className="absolute bottom-0 inset-x-0 p-3 flex items-end justify-between gap-2">
          <div className="min-w-0 flex-1 pointer-events-none">
            <h3 className="font-display text-lg uppercase leading-tight text-white truncate">
              {item.title}
            </h3>
            <p className="text-[9px] uppercase tracking-widest text-white/55 mt-0.5">
              {hovered ? "Click for full screen" : "Hover to preview"}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={muted ? "Turn audio on" : "Turn audio off"}
              title={muted ? "Audio Off — click to unmute" : "Audio On — click to mute"}
              className={`size-8 border grid place-items-center backdrop-blur-sm transition-all duration-200 ${
                !muted
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-black/75 text-white border-white/25 hover:border-primary hover:text-primary"
              }`}
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <span
              className="size-8 bg-black/75 text-white border border-white/25 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden
            >
              <Maximize2 className="size-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DriveReelLightbox({
  item,
  onClose,
}: {
  item: DriveWorkItem | null;
  onClose: () => void;
}) {
  const [useEmbed, setUseEmbed] = useState(false);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 animate-page-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="w-full max-w-lg bg-neutral-950 border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
              {item.category}
            </div>
            <h3 className="font-display text-2xl uppercase truncate leading-none mt-0.5">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="size-9 border border-white/15 grid place-items-center text-white/70 hover:text-white hover:border-primary shrink-0"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="aspect-[9/14] max-h-[72vh] w-full bg-black flex items-center justify-center">
          {useEmbed ? (
            <iframe
              src={item.embedUrl}
              title={item.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="size-full border-0"
            />
          ) : (
            <video
              src={item.videoUrl}
              poster={item.thumbnailUrl}
              autoPlay
              loop
              controls
              playsInline
              onError={() => setUseEmbed(true)}
              className="size-full object-contain"
            />
          )}
        </div>

        <div className="px-5 py-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setUseEmbed((v) => !v)}
            className="text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-primary"
          >
            {useEmbed ? "Switch to Direct Player" : "Switch to Drive Player"}
          </button>
          <a
            href={item.driveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-white"
          >
            Open in Drive <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
