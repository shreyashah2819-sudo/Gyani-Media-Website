import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  Check,
  Film,
  Mic,
  Sparkles,
  Youtube,
  Instagram,
  MapPin,
} from "lucide-react";

export const Route = createFileRoute("/studio")({
  component: StudioPage,
  head: () => ({
    meta: [
      { title: "Gyani Studio — Podcast, Video Shoot & Photoshoot Studio in Ahmedabad" },
      {
        name: "description",
        content:
          "Book Gyani Studio in Ahmedabad for podcasts, 4K video shoots, photoshoots, founder interviews & reels. Featured Podcast Package: 6 videos on @amdavad.media, @gyani.media & YouTube in ₹20,000 with Shoot & Edit FREE.",
      },
      {
        name: "keywords",
        content: [
          "podcast studio Ahmedabad",
          "best podcast studio in Ahmedabad",
          "podcast recording studio Gujarat",
          "YouTube podcast studio Ahmedabad",
          "video shoot studio Ahmedabad",
          "photoshoot studio Ahmedabad",
          "reel shoot studio Ahmedabad",
          "commercial shoot studio Gujarat",
          "product photoshoot studio Shyamal",
          "founder interview studio Ahmedabad",
          "multi camera podcast setup",
          "4K video production studio Ahmedabad",
          "studio on rent Ahmedabad",
          "content creation studio Gujarat",
          "Gyani Studio Ahmedabad",
          "Gyani Media Studio Sun Gravitas",
          "audio visual studio Ahmedabad",
          "brand shoot studio India",
          "corporate video shoot Ahmedabad",
          "studio with editing Ahmedabad",
        ].join(", "),
      },
      { property: "og:title", content: "Gyani Studio — Podcast, Video & Photoshoot Studio" },
      {
        property: "og:description",
        content:
          "Featured Podcast Package: 6 videos across Amdavad Media, Gyani Media & YouTube in ₹20,000 — Shoot & Edit FREE.",
      },
      { property: "og:url", content: "/studio" },
    ],
    links: [{ rel: "canonical", href: "/studio" }],
  }),
});

const studioCapabilities = [
  {
    icon: Mic,
    title: "Podcast Recording",
    text: "Broadcast-grade microphones, acoustically treated setup, multi-angle 4K cameras, and warm cinematic lighting built for founder talks, interviews, and viral podcast clips.",
  },
  {
    icon: Film,
    title: "Video & Reel Shoots",
    text: "High-converting brand films, commercial video shoots, YouTube shows, talking-head content, and vertical Instagram reels shot and edited in-house.",
  },
  {
    icon: Camera,
    title: "Photoshoots",
    text: "Studio-lit product photography, fashion & catalogue shoots, executive portraits, founder headshots, and e-commerce campaign visuals.",
  },
];

const packages = [
  {
    id: "podcast-flagship",
    featured: true,
    badge: "Most Popular · Best Value",
    name: "Podcast Growth Package",
    price: "₹20,000",
    priceNote: "All-inclusive package · Shoot & Edit FREE",
    tagline:
      "Your complete podcast-to-reach engine: recorded in our studio, professionally edited for free, and published across our massive network.",
    features: [
      "6 Professionally Produced Videos",
      "Published on @amdavad.media (Instagram)",
      "Published on @gyani.media (Instagram)",
      "Published on Official YouTube Channel",
      "Studio Shoot Completely FREE",
      "Professional Video Editing Completely FREE",
      "Multi-Camera Angles, Pro Audio & Lighting",
      "Distribution Across 750K+ Social Network",
    ],
    cta: "Book Podcast Package",
  },
  {
    id: "studio-video-reels",
    featured: false,
    badge: "Video Production",
    name: "Video & Reel Shoot Package",
    price: "Custom",
    priceNote: "Tailored to shoot duration & deliverables",
    tagline:
      "Ideal for founders, creators, and brands who want crisp studio reels, ads, and promotional videos ready for Instagram and YouTube.",
    features: [
      "Full Studio Access + Pro Lighting Setup",
      "Short-Form Vertical Reels & Ad Cuts",
      "Creative Direction & Script Support",
      "Color Grading & Sound Mixing",
      "High-Retention Captions & Hooks",
    ],
    cta: "Enquire for Video Shoot",
  },
  {
    id: "photoshoot-package",
    featured: false,
    badge: "Photography",
    name: "Brand & Product Photoshoot",
    price: "Custom",
    priceNote: "Product, fashion, portrait & catalogue shoots",
    tagline:
      "Studio-grade photography crafted to elevate your website, catalog, packaging, and social media presence.",
    features: [
      "Controlled Studio Lighting & Backdrops",
      "Product, Apparel & Founder Portraits",
      "Multiple Angles & Creative Compositions",
      "Professional Retouching & Color Balance",
      "High-Resolution Web & Print Delivery",
    ],
    cta: "Book Photoshoot",
  },
  {
    id: "podcast-session-rental",
    featured: false,
    badge: "Hourly / Half-Day",
    name: "Podcast Studio Rental",
    price: "Custom",
    priceNote: "Flexible slots · Technical support available",
    tagline:
      "Need just the space and gear? Reserve our acoustically treated podcast and recording studio in Shyamal, Ahmedabad.",
    features: [
      "Acoustically Treated Recording Room",
      "Broadcast Microphones & Audio Interface",
      "4K Camera & Studio Lighting Ready",
      "Optional On-Site Camera & Sound Operator",
      "Comfortable Guest Waiting Area",
    ],
    cta: "Reserve Studio Slot",
  },
];

const studioGallery = [
  {
    src: "/studio-1.jpg",
    title: "Podcast & Interview Lounge",
    caption: "Signature Gyani Media set with boom mics, acoustic curtains & warm LED lighting.",
  },
  {
    src: "/studio-2.jpg",
    title: "Multi-Cam Lighting Floor",
    caption: "Godox SL100Bi softboxes, diffused key panels & camera-ready production setup.",
  },
];

function StudioPage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
            <Mic className="size-3.5" /> Gyani Studio · Ahmedabad
          </span>
          <h1 className="font-display text-6xl md:text-9xl uppercase mt-4 leading-[0.9]">
            Podcast. <span className="text-primary">Shoot.</span> Create.
          </h1>
          <p className="mt-8 max-w-3xl text-lg text-white/75 leading-relaxed">
            Ahmedabad's all-in-one production studio for <strong>podcasts</strong>,{" "}
            <strong>4K video shoots</strong>, <strong>photoshoots</strong>,{" "}
            <strong>Instagram reels</strong>, <strong>founder interviews</strong>, and{" "}
            <strong>YouTube shows</strong> — equipped with pro lighting, crystal-clear
            audio, and in-house editing right at 620, Sun Gravitas, Shyamal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#packages"
              className="btn-shine-fx inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors min-h-11"
            >
              Explore Studio Packages <ArrowRight className="size-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-colors min-h-11"
            >
              Book Studio Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities Strip */}
      <section className="px-6 py-16 border-b border-white/10 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {studioCapabilities.map((c, idx) => {
            const Icon = c.icon;
            return (
              <article
                key={c.title}
                style={
                  {
                    "--card-accent": "var(--primary)",
                    animationDelay: `${idx * 100}ms`,
                  } as React.CSSProperties
                }
                className="service-card-fx border border-white/10 bg-white/[0.02] p-7 hover:bg-white/[0.05] hover:border-primary/40"
              >
                <div className="size-11 bg-primary/15 border border-primary/30 text-primary grid place-items-center mb-5">
                  <Icon className="size-5" />
                </div>
                <h2 className="font-display text-3xl uppercase leading-none">{c.title}</h2>
                <p className="text-sm text-white/65 mt-3 leading-relaxed">{c.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Packages (Highlighted Main Podcast Package + Related Packages) */}
      <section id="packages" className="px-6 py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                <Sparkles className="size-3.5 animate-pulse" /> Studio Packages
              </span>
              <h2 className="font-display text-5xl md:text-7xl uppercase mt-3 leading-none">
                Pick Your <span className="text-primary">Studio</span> Plan.
              </h2>
            </div>
            <p className="text-sm text-white/60 max-w-md">
              Launch your podcast across Ahmedabad's biggest pages with zero shoot or editing
              fees, or book a custom video/photoshoot session.
            </p>
          </div>

          {/* Highlighted Main Package */}
          {packages
            .filter((p) => p.featured)
            .map((p) => (
              <article
                key={p.id}
                style={{ "--card-accent": "var(--primary)" } as React.CSSProperties}
                className="service-card-fx flagship-yellow border-2 border-primary bg-primary/[0.08] p-8 md:p-10 mb-8"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest mb-5">
                      <Sparkles className="size-3" /> {p.badge}
                    </div>
                    <h3 className="font-display text-4xl md:text-6xl uppercase leading-none">
                      {p.name}
                    </h3>
                    <div className="mt-5 flex flex-wrap items-baseline gap-3">
                      <span className="font-display text-6xl md:text-7xl text-primary leading-none">
                        {p.price}
                      </span>
                      <span className="text-xs uppercase tracking-widest font-bold bg-green-500/20 text-green-300 border border-green-500/30 px-2.5 py-1">
                        Shoot &amp; Edit FREE
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-widest text-white/50 mt-2">
                      {p.priceNote}
                    </p>
                    <p className="text-sm text-white/80 mt-5 leading-relaxed">{p.tagline}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] font-bold text-white/85">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 bg-black/30">
                        <Instagram className="size-3.5 text-primary" /> @amdavad.media
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 bg-black/30">
                        <Instagram className="size-3.5 text-primary" /> @gyani.media
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 bg-black/30">
                        <Youtube className="size-3.5 text-red-400" /> YouTube Channel
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:pl-8 lg:border-l border-white/15">
                    <ul className="grid sm:grid-cols-2 gap-3.5">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-sm text-white/95 font-medium"
                        >
                          <Check className="size-4 text-primary shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        to="/contact"
                        className="btn-shine-fx inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors"
                      >
                        {p.cta} <ArrowRight className="size-4" />
                      </Link>
                      <a
                        href="https://wa.me/919106572458?text=Hi%20Gyani%20Media%2C%20I%20want%20to%20book%20the%20%E2%82%B920%2C000%20Podcast%20Growth%20Package%20(6%20videos%20with%20shoot%20%26%20edit%20free)."
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-7 py-4 border border-white/25 text-white font-bold uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-colors"
                      >
                        Book on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}

          {/* Related Studio Packages (Compact 3-Column Row) */}
          <div className="grid md:grid-cols-3 gap-6">
            {packages
              .filter((p) => !p.featured)
              .map((p, idx) => (
                <article
                  key={p.id}
                  style={
                    {
                      "--card-accent":
                        idx === 0
                          ? "var(--brand-blue)"
                          : idx === 1
                            ? "var(--brand-orange)"
                            : "var(--primary)",
                      animationDelay: `${120 + idx * 100}ms`,
                    } as React.CSSProperties
                  }
                  className="service-card-fx group flex flex-col justify-between border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/25 p-7"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-primary">
                      {p.badge}
                    </span>
                    <h3 className="font-display text-3xl uppercase mt-2 leading-none">
                      {p.name}
                    </h3>
                    <div className="mt-4 font-display text-4xl text-white leading-none">
                      {p.price}
                    </div>
                    <p className="text-[11px] text-white/45 mt-1">{p.priceNote}</p>
                    <p className="text-xs text-white/65 mt-4 leading-relaxed">{p.tagline}</p>

                    <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-xs text-white/80"
                        >
                          <Check className="size-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary group-hover:gap-3 transition-all"
                  >
                    {p.cta} <ArrowRight className="size-3.5" />
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* Real Studio Gallery */}
      <section className="px-6 py-20 border-b border-white/10 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-xs">
                Inside the Space
              </span>
              <h2 className="font-display text-5xl md:text-6xl uppercase mt-3 leading-none">
                Studio <span className="text-primary">Gallery</span>.
              </h2>
            </div>
            <p className="text-sm text-white/60 max-w-sm">
              Step inside Gyani Studio — built for podcasts, video shoots, and creator
              sessions at Sun Gravitas, Ahmedabad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {studioGallery.map((photo) => (
              <figure
                key={photo.src}
                className="group overflow-hidden border border-white/10 hover:border-primary card-lift bg-neutral-950"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-6">
                    <h3 className="font-display text-2xl md:text-3xl uppercase text-white leading-none">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-white/75 mt-1.5">{photo.caption}</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SEO-rich About Studio Section */}
      <section className="px-6 py-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto space-y-6 text-white/75 leading-relaxed">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">
            Why Choose Gyani Studio
          </span>
          <h2 className="font-display text-4xl md:text-6xl uppercase text-white leading-none">
            Built for Creators, Founders &amp; Growing Brands.
          </h2>
          <p className="text-sm md:text-base">
            Whether you are searching for a professional <strong>podcast studio in Ahmedabad</strong>,
            a fully lit <strong>video shoot studio in Gujarat</strong>, or a versatile{" "}
            <strong>photoshoot studio near Shyamal Cross Road</strong>, Gyani Studio delivers
            production quality without agency friction. From multi-camera YouTube podcast
            recording and crisp audio engineering to commercial product shoots, fashion
            catalogues, voice-over recording, and viral Instagram reels — our team handles
            shoot, editing, and distribution under one roof.
          </p>
          <p className="text-sm md:text-base">
            With our flagship <strong>₹20,000 Podcast Growth Package</strong>, you don't just
            record content — you get <strong>6 edited videos published across @amdavad.media,
            @gyani.media, and YouTube</strong>, turning a single studio visit into city-wide
            brand authority.
          </p>
          <a
            href="https://share.google/6ApvEwNGwuuExkAEx"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary hover:underline pt-2"
          >
            <MapPin className="size-4" />
            620, Sun Gravitas, Radio Mirchi Tower Road, Nr Shyamal Cross Road, Ahmedabad - 380015
          </a>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-20 text-center">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-6">
          Ready to Hit <span className="text-primary">Record</span>?
        </h2>
        <p className="text-white/60 text-sm max-w-md mx-auto mb-8">
          Reserve your podcast, video shoot, or photoshoot slot at Gyani Studio today.
        </p>
        <Link
          to="/contact"
          className="btn-shine-fx inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors min-h-11"
        >
          Book Your Studio Session <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
