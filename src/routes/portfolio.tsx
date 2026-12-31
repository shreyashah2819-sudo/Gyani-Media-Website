import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ExternalLink, Film } from "lucide-react";
import {
  DRIVE_CATEGORIES,
  DRIVE_FOLDER_URL,
  driveWorkItems,
  type DriveCategory,
  type DriveWorkItem,
} from "@/lib/drive-portfolio";
import { DriveReelCard, DriveReelLightbox } from "@/components/drive-reel-card";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Work & Portfolio — Gyani Media" },
      {
        name: "description",
        content:
          "Explore Gyani Media's full portfolio across Car Reels, Celebrities, Collab & Marketing, Events, Outfit, Real Estate, and more.",
      },
      { property: "og:title", content: "Work & Portfolio — Gyani Media" },
      {
        property: "og:description",
        content: "Hover any reel to play with instant audio on/off controls.",
      },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
});

type FilterValue = "All" | DriveCategory;

function Portfolio() {
  const [active, setActive] = useState<FilterValue>("All");
  const [selected, setSelected] = useState<DriveWorkItem | null>(null);

  const visibleItems = useMemo(
    () =>
      driveWorkItems.filter((item) =>
        (DRIVE_CATEGORIES as readonly string[]).includes(item.category),
      ),
    [],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: visibleItems.length };
    for (const c of DRIVE_CATEGORIES) map[c] = 0;
    for (const item of visibleItems) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [visibleItems]);

  const shown = useMemo(
    () =>
      active === "All"
        ? visibleItems
        : visibleItems.filter((item) => item.category === active),
    [active, visibleItems],
  );

  // When viewing "All", group cleanly by category so every folder is arranged neatly
  const grouped = useMemo(() => {
    if (active !== "All") return [{ category: active, items: shown }];
    return DRIVE_CATEGORIES.map((cat) => ({
      category: cat,
      items: visibleItems.filter((i) => i.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [active, shown, visibleItems]);

  return (
    <div className="bg-background">
      {/* Header */}
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
              <Film className="size-3.5" /> Selected Work · {visibleItems.length} Reels
            </span>
            <h1 className="font-display text-6xl md:text-9xl uppercase mt-4 leading-[0.9]">
              Our <span className="text-primary">Portfolio</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-white/70">
              Hover over any video to start playing instantly, toggle audio on or off right
              on the reel, or click to watch in full screen.
            </p>
          </div>
          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 hover:border-primary hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors self-start lg:self-end shrink-0"
          >
            Open Drive Archive <ExternalLink className="size-4" />
          </a>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="px-6 py-6 border-b border-white/10 sticky top-[72px] z-30 bg-background/90 backdrop-blur-md overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-2.5">
          {(["All", ...DRIVE_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 py-2.5 rounded-full border text-xs uppercase tracking-widest font-bold transition-all whitespace-nowrap inline-flex items-center gap-2 min-h-10 ${
                active === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_8px_24px_-8px_rgba(245,197,66,0.55)]"
                  : "border-white/15 bg-white/[0.03] text-white/75 hover:border-primary hover:text-primary"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 ${
                  active === cat
                    ? "bg-black/20 text-primary-foreground"
                    : "bg-white/10 text-white/55"
                }`}
              >
                {counts[cat] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Categorized Reel Grids */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        {grouped.map((group) => (
          <section key={group.category} className="space-y-8">
            <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
                  Category
                </span>
                <h2 className="font-display text-4xl md:text-5xl uppercase leading-none mt-1">
                  {group.category}
                </h2>
              </div>
              <span className="text-xs uppercase tracking-widest text-white/40 font-bold">
                {group.items.length} Video{group.items.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {group.items.map((item) => (
                <DriveReelCard key={item.id} item={item} onOpen={setSelected} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="px-6 py-24 border-t border-white/10 text-center">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-8">
          Your brand, next in the reel.
        </h2>
        <Link
          to="/contact"
          className="btn-shine-fx inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm min-h-11 hover:bg-white transition-colors"
        >
          Get In Touch
        </Link>
      </section>

      {/* Fullscreen Video Lightbox */}
      <DriveReelLightbox item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
