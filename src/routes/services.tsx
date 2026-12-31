import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  component: Services,
  head: () => ({
    meta: [
      { title: "Services — Gyani Media" },
      {
        name: "description",
        content:
          "Gujarat & India Bulk Campaigns, Marketing Reel Creation, Digital Marketing, Content Studio, and Traditional Advertising by Gyani Media, Ahmedabad.",
      },
      { property: "og:title", content: "Services — Gyani Media" },
      {
        property: "og:description",
        content:
          "Bulk Campaigns, Marketing Reels, Meta & Google Ads, shoots, hoardings, and rickshaw branding.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

function accentCssVar(accent: "primary" | "brand-blue" | "brand-orange") {
  if (accent === "brand-orange") return "var(--brand-orange)";
  if (accent === "brand-blue") return "var(--brand-blue)";
  return "var(--primary)";
}

function Services() {
  const flagship = services.filter((s) => s.featured);
  const core = services.filter((s) => !s.featured);

  return (
    <div className="bg-background">
      {/* Compact Hero */}
      <section className="px-6 pt-20 pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-xs">
              Services
            </span>
            <h1 className="font-display text-6xl md:text-8xl uppercase mt-3 leading-[0.9]">
              One team. <span className="text-primary">Every channel.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm md:text-base text-white/65 leading-relaxed">
            Strategy, bulk campaigns, reel production, and media buying — compact, fast, and
            built for measurable growth.
          </p>
        </div>
      </section>

      {/* Flagship Bulk Campaigns (Highlighted 2-Column Row) */}
      <section className="px-6 py-14 border-b border-white/10 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-primary text-[11px] font-bold uppercase tracking-widest mb-6">
            <Sparkles className="size-3.5 animate-pulse" /> Flagship Bulk Campaigns
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {flagship.map((s, idx) => {
              const isOrange = s.accent === "brand-orange";
              return (
                <article
                  key={s.slug}
                  style={
                    {
                      "--card-accent": accentCssVar(s.accent),
                      animationDelay: `${idx * 120}ms`,
                    } as React.CSSProperties
                  }
                  className={`service-card-fx group flex flex-col justify-between p-7 md:p-8 border ${
                    isOrange
                      ? "flagship-orange border-brand-orange/60 bg-brand-orange/[0.07] hover:bg-brand-orange/[0.12]"
                      : "flagship-yellow border-primary/60 bg-primary/[0.07] hover:bg-primary/[0.12]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className={`size-10 bg-${s.accent} grid place-items-center transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110`}
                      >
                        <Sparkles className="size-4 text-background" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${
                          isOrange
                            ? "bg-brand-orange text-black"
                            : "bg-primary text-primary-foreground"
                        }`}
                      >
                        {s.badge ?? "Featured"}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl md:text-4xl uppercase leading-none">
                      {s.title}
                    </h2>
                    <p className="text-sm text-white/75 mt-2.5 leading-relaxed">
                      {s.tagline}
                    </p>

                    <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs md:text-sm text-white/90 group-hover:translate-x-0.5 transition-transform duration-300"
                        >
                          <Check
                            className={`size-4 shrink-0 mt-0.5 ${
                              isOrange ? "text-brand-orange" : "text-primary"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <Link
                      to="/contact"
                      className={`btn-shine-fx inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all group-hover:gap-3 ${
                        isOrange
                          ? "bg-brand-orange text-black hover:bg-white"
                          : "bg-primary text-primary-foreground hover:bg-white"
                      }`}
                    >
                      Launch Campaign <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Services (Compact Animated 2x2 Grid) */}
      <section className="px-6 py-14">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <span className="text-white/45 text-[11px] font-bold uppercase tracking-widest">
              Core Capabilities
            </span>
            <span className="text-white/30 text-[10px] uppercase tracking-widest">
              {core.length} Divisions
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {core.map((s, idx) => (
              <article
                key={s.slug}
                style={
                  {
                    "--card-accent": accentCssVar(s.accent),
                    animationDelay: `${160 + idx * 90}ms`,
                  } as React.CSSProperties
                }
                className="service-card-fx group flex flex-col justify-between p-6 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/25"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`size-9 bg-${s.accent} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
                    />
                    <span className="font-display text-2xl text-white/15 group-hover:text-white/35 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl uppercase leading-none">
                    {s.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-2 leading-relaxed">
                    {s.tagline}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-white/80 group-hover:text-white transition-colors"
                      >
                        <Check className="size-3.5 text-primary shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary group-hover:gap-2.5 transition-all"
                >
                  Enquire <ArrowRight className="size-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-16 border-t border-white/10 text-center">
        <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">
          Not sure where to start?
        </h2>
        <p className="text-white/60 text-sm max-w-md mx-auto mb-8">
          Book a quick call. We'll map out the exact mix of campaigns and content for your
          brand.
        </p>
        <Link
          to="/contact"
          className="btn-shine-fx inline-flex items-center gap-2 px-9 py-3.5 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors min-h-11"
        >
          Book a Call <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
