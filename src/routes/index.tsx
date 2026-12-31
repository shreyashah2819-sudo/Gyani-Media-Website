import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Sparkles } from "lucide-react";
import { services, stats, process } from "@/lib/site-data";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-env";
import {
  defaultInstagramProfiles,
  type InstagramProfileData,
} from "@/lib/reels";
import { driveWorkItems, type DriveWorkItem } from "@/lib/drive-portfolio";
import { DriveReelCard, DriveReelLightbox } from "@/components/drive-reel-card";
import { InstagramProfileModal } from "@/components/instagram-profile-modal";
import { ReviewsSection } from "@/components/reviews-section";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const [dbStats, setDbStats] = useState<Array<{ label: string; value: number; suffix: string }> | null>(null);
  const [dbIG, setDbIG] = useState<InstagramProfileData | null>(null);
  const [selectedIG, setSelectedIG] = useState<InstagramProfileData | null>(null);
  const [selectedWork, setSelectedWork] = useState<DriveWorkItem | null>(null);
  const [dbPillars, setDbPillars] = useState<Array<{ slug: string; title: string; tagline: string; accent: string; items: string[] }> | null>(null);

  const homeFeaturedWork = driveWorkItems.filter((i) => i.category === "Home").slice(0, 4);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    supabase.from("site_stats").select("label,value,suffix").eq("is_active", true).order("sort_order")
      .then(({ data }) => setDbStats(data ?? []));
    supabase.from("instagram_profiles").select("*").eq("is_active", true).order("sort_order").limit(1).maybeSingle()
      .then(({ data }) => { if (data) setDbIG(data as unknown as InstagramProfileData); });
    supabase.from("arsenal_pillars").select("slug,title,tagline,accent,items").eq("is_active", true).order("sort_order")
      .then(({ data }) => setDbPillars((data ?? []) as Array<{ slug: string; title: string; tagline: string; accent: string; items: string[] }>));
  }, []);

  const primaryIG = dbIG ?? defaultInstagramProfiles[0];

  const statsToRender = dbStats && dbStats.length > 0
    ? dbStats.map((s, i) => ({
        value: s.value.toLocaleString("en-IN") + (s.suffix || ""),
        label: s.label,
        color: ["text-primary", "text-brand-blue", "text-brand-orange", "text-white"][i % 4],
      }))
    : stats;

  const pillarsToRender = dbPillars && dbPillars.length > 0
    ? dbPillars.map((p) => ({ slug: p.slug, title: p.title, tagline: p.tagline, accent: p.accent, items: p.items ?? [], featured: false, badge: undefined as string | undefined }))
    : services.map((s) => ({ slug: s.slug, title: s.title, tagline: s.tagline, accent: s.accent as string, items: [...s.items] as string[], featured: Boolean(s.featured), badge: s.badge }));

  return (
    <div className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative px-6 pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/4 size-[560px] rounded-full bg-primary/[0.11] blur-[150px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-10 right-1/6 size-[420px] rounded-full bg-white/[0.05] blur-[130px]"
        />
        <div className="max-w-7xl mx-auto relative">
          <div className="relative z-10 animate-reveal">
            <div className="inline-flex items-center gap-2 mb-8 border border-primary/25 bg-primary/[0.06] backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] text-white/85">
              <Sparkles className="size-3 text-primary" />
              Ahmedabad · Since 2022
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-[96px] leading-[0.95] uppercase tracking-tighter mb-8 max-w-5xl">
              Best <span className="text-gold-gradient">Digital Marketing</span>, PR &amp; Advertisement Company of <span className="text-gold-gradient">Gujarat</span>
            </h1>
            <p className="max-w-xl text-xl md:text-2xl text-white/75 mb-10 text-pretty font-medium">
              Grow your Business with Gyani Media
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="btn-shine-fx inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:bg-white transition-all hover:scale-[1.03] min-h-11"
              >
                See Our Work <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors min-h-11"
              >
                Book Appointment
              </Link>
            </div>
          </div>
          <div
            className="absolute -right-20 -top-10 opacity-[0.04] select-none pointer-events-none hidden md:block animate-float-slow"
            aria-hidden
          >
            <span className="font-display text-[24rem] leading-none">GYANI</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative border-y border-white/10 py-14 px-6 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {statsToRender.map((s, i) => (
            <div
              key={s.label}
              className="animate-reveal surface-luxe card-lift rounded-md p-6 md:p-7"
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <div className={`${s.color} font-display text-5xl md:text-6xl leading-none tabular-nums`}>
                {s.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mt-3">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16 gap-6 flex-wrap">
            <h2 className="font-display text-5xl md:text-6xl uppercase">The Arsenal</h2>
            <div className="h-px flex-1 mx-6 bg-white/10 hidden md:block" />
            <p className="text-xs uppercase tracking-widest text-white/40">Core Pillars</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillarsToRender.map((s) => {
              const isHighlighted = s.featured;
              const borderHighlight =
                s.accent === "brand-orange"
                  ? "border-brand-orange/70 bg-brand-orange/[0.08] shadow-[0_0_45px_-18px_rgba(201,151,31,0.55)]"
                  : "border-primary/70 bg-primary/[0.08] shadow-[0_0_45px_-18px_rgba(245,197,66,0.55)]";
              const hoverBg =
                s.accent === "primary"
                  ? "hover:bg-primary hover:text-primary-foreground"
                  : s.accent === "brand-blue"
                    ? "hover:bg-brand-blue hover:text-black"
                    : s.accent === "brand-orange"
                      ? "hover:bg-brand-orange hover:text-black"
                      : "hover:bg-white/10";
              return (
                <Link
                  to="/services"
                  key={s.slug}
                  className={`relative border p-10 group transition-all duration-500 card-lift ${
                    isHighlighted ? borderHighlight : "border-white/10 bg-background"
                  } ${hoverBg}`}
                >
                  {isHighlighted && (
                    <div
                      className={`absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest ${
                        s.accent === "brand-orange"
                          ? "bg-brand-orange text-black"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <Sparkles className="size-3" /> {s.badge ?? "Highlighted"}
                    </div>
                  )}
                  <div className={`size-12 mb-8 flex items-center justify-center transition-colors bg-${s.accent}`}>
                    <div className="size-4 bg-background group-hover:bg-white/40" />
                  </div>
                  <h3 className="font-display text-4xl uppercase mb-4">{s.title}</h3>
                  <p className={`text-sm mb-6 ${isHighlighted ? "text-white/80" : "text-white/55"} group-hover:text-black/75 transition-colors`}>
                    {s.tagline}
                  </p>
                  <ul className={`space-y-2 text-sm ${isHighlighted ? "text-white/85 font-medium" : "text-white/50"} group-hover:text-black/85 transition-colors`}>
                    {s.items.slice(0, 5).map((i) => (
                      <li key={i}>· {i}</li>
                    ))}
                  </ul>
                  <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold">
                    Explore <ArrowRight className="size-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 px-6 border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">
              The Playbook
            </span>
            <h2 className="font-display text-5xl md:text-6xl uppercase mt-3">
              How we win.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map((p) => (
              <div
                key={p.step}
                className="surface-luxe card-lift rounded-md p-8 group hover:border-primary/40"
              >
                <div className="font-display text-6xl text-gold-gradient mb-5 leading-none tabular-nums">
                  {p.step}
                </div>
                <h3 className="font-display text-2xl uppercase mb-3 tracking-wide">
                  {p.title}
                </h3>
                <p className="text-sm text-white/65 leading-[1.7]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-24 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 flex items-end justify-between flex-wrap gap-6">
            <div>
              <span className="text-brand-blue font-bold uppercase tracking-widest text-xs">
                Featured Impact
              </span>
              <h2 className="font-display text-5xl md:text-7xl uppercase mt-4">
                Proof is in the <span className="text-brand-orange">Reels</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-brand-orange hover:border-brand-orange transition-colors"
            >
              View All Work <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {homeFeaturedWork.map((item) => (
              <DriveReelCard key={item.id} item={item} onOpen={setSelectedWork} />
            ))}
          </div>
          <DriveReelLightbox item={selectedWork} onClose={() => setSelectedWork(null)} />
        </div>
      </section>

      {/* REAL CLIENT REVIEWS */}
      <ReviewsSection />

      {/* IG PROOF */}
      <section className="py-16 px-6 border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <Link
            to="/instagram"
            className="flex items-center gap-5 text-left group cursor-pointer"
          >
            <div className="size-16 bg-white rounded-full overflow-hidden ring-2 ring-primary/50 group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/amdavad-media-logo.png"
                alt="Amdavad Media logo"
                className="size-full object-cover"
              />
            </div>
            <div>
              <div className="font-display text-4xl uppercase leading-none group-hover:text-primary transition-colors">
                @{primaryIG.handle}
              </div>
              <div className="text-sm text-white/60 mt-2">
                Follow our official Instagram pages — Amdavad Media, Gyani Media &amp; Wonderful Ahmedabad.
              </div>
            </div>
          </Link>
          <div className="flex flex-wrap gap-3">
            <a
              href={primaryIG.url}
              target="_blank"
              rel="noreferrer"
              className="btn-shine-fx inline-flex items-center gap-2 px-7 py-4 bg-primary text-primary-foreground hover:bg-white font-bold uppercase tracking-widest text-sm min-h-11 transition-colors"
            >
              <Instagram className="size-4" /> Follow Us
            </a>
            <Link
              to="/instagram"
              className="inline-flex items-center gap-2 px-7 py-4 border border-white/20 hover:border-primary hover:text-primary font-bold uppercase tracking-widest text-sm min-h-11 transition-colors"
            >
              Our Social Media <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <InstagramProfileModal profile={selectedIG} onClose={() => setSelectedIG(null)} />

      {/* FINAL CTA */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-display text-6xl md:text-9xl uppercase leading-none mb-12">
            Ready to <br />
            <span className="text-primary">Go Viral?</span>
          </h2>
          <Link
            to="/contact"
            className="animate-glow-pulse btn-shine-fx inline-grid place-items-center size-48 rounded-full border-2 border-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground hover:scale-105 text-white font-bold uppercase tracking-widest text-sm transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
