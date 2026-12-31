import { createFileRoute } from "@tanstack/react-router";
import { Instagram, BadgeCheck, ExternalLink, ArrowUpRight } from "lucide-react";
import {
  DEFAULT_INSTAGRAM_AVATAR,
  defaultInstagramProfiles,
} from "@/lib/reels";

export const Route = createFileRoute("/instagram")({
  component: InstagramPage,
  head: () => ({
    meta: [
      { title: "Our Social Media — Gyani Media" },
      {
        name: "description",
        content:
          "Follow Gyani Media across Instagram: @amdavad.media, @gyani.media, and @wonderful_ahmedabad.",
      },
      { property: "og:title", content: "Our Social Media — Gyani Media" },
      {
        property: "og:description",
        content: "Connect with us on Instagram.",
      },
      { property: "og:url", content: "/instagram" },
    ],
    links: [{ rel: "canonical", href: "/instagram" }],
  }),
});

function InstagramPage() {
  return (
    <div className="bg-background">
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-xs inline-flex items-center gap-2">
              <Instagram className="size-3.5" /> Social Network · 6 Official Pages
            </span>
            <h1 className="font-display text-6xl md:text-9xl uppercase mt-4 leading-[0.9]">
              Our <span className="text-primary">Social Media</span> Pages.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-white/70">
              Follow our official Instagram pages for daily city updates, campaigns, and creative
              work.
            </p>
          </div>
          <div className="border border-primary/40 bg-primary/[0.07] px-8 py-6 shrink-0 self-start lg:self-end text-left lg:text-right animate-glow-pulse">
            <div className="font-display text-5xl md:text-6xl text-primary leading-none">
              750K+
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/75 mt-2 font-bold">
              Combined Followers &amp; Growing
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {defaultInstagramProfiles.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group relative border border-white/10 bg-white/[0.02] hover:border-primary card-lift p-8 flex flex-col items-center text-center"
            >
              <div className="size-36 rounded-full p-1 bg-gradient-to-tr from-[#fff1c2] via-[#fdb813] to-[#d97706] mb-6 group-hover:scale-105 transition-transform duration-500 shadow-[0_12px_32px_-12px_rgba(245,197,66,0.5)]">
                <div className="size-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={p.avatar_url || DEFAULT_INSTAGRAM_AVATAR}
                    alt={`${p.display_name} logo`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = DEFAULT_INSTAGRAM_AVATAR;
                    }}
                    className="size-full object-cover"
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-3xl uppercase tracking-wider">
                  {p.display_name}
                </h2>
                {p.is_verified && <BadgeCheck className="size-5 text-sky-400 shrink-0" />}
              </div>

              <span className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary font-bold text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                @{p.handle} <ArrowUpRight className="size-3.5" />
              </span>

              {p.category && (
                <p className="text-[10px] uppercase tracking-widest text-white/40 mt-4 font-bold">
                  {p.category}
                </p>
              )}

              {p.bio && (
                <p className="text-sm text-white/65 mt-3 leading-relaxed flex-1">
                  {p.bio}
                </p>
              )}

              <span className="btn-shine-fx mt-8 w-full py-3 rounded-md bg-primary text-primary-foreground text-[11px] font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2 group-hover:bg-[#a37305] group-hover:text-white transition-colors">
                <Instagram className="size-4" /> Visit on Instagram{" "}
                <ExternalLink className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="px-6 pb-20 pt-4">
        <div className="max-w-6xl mx-auto border border-white/10 bg-white/[0.02] p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">
              One Network. Massive Reach.
            </div>
            <h3 className="font-display text-3xl md:text-4xl uppercase mt-1 leading-none">
              750K+ Followers Across 6 Official Pages
            </h3>
          </div>
          <a
            href="https://instagram.com/amdavad.media"
            target="_blank"
            rel="noreferrer"
            className="btn-shine-fx inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-[#a37305] hover:text-white transition-colors shrink-0"
          >
            <Instagram className="size-4" /> Follow the Network <ExternalLink className="size-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
