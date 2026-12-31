import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About Us — Gyani Media Pvt. Ltd." },
      {
        name: "description",
        content:
          "Meet the directors and story behind Gyani Media — Ahmedabad's full-service digital marketing and advertising agency.",
      },
      { property: "og:title", content: "About Us — Gyani Media" },
      {
        property: "og:description",
        content: "Founded by Mohit Tank and Niki Shah. 200+ brands, 500+ campaigns, one team.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const directors = [
  { name: "Mohit Tank", role: "Co-Founder & Director", initials: "MT" },
  { name: "Niki Shah", role: "Co-Founder & Director", initials: "NS" },
];

const clientsList = [
  { name: "Gujarat Titans", logo: "/clients/gujarat-titans.png" },
  { name: "Rajasthan Royals", logo: "/clients/rajasthan-royals.png" },
  { name: "Decathlon", logo: "/clients/decathlon.svg" },
  { name: "Panasonic", logo: "/clients/panasonic.png" },
  { name: "Maruti Suzuki", logo: "/clients/maruti-suzuki.png" },
  { name: "Ather", logo: "/clients/ather.png" },
  { name: "Realme", logo: "/clients/realme.png" },
  { name: "Colors Gujarati", logo: "/clients/colors-gujarati.png" },
  { name: "Havmor", logo: "/clients/havmor.png" },
  { name: "Dangee Dums", logo: "/clients/dangee-dums.png" },
  { name: "Poojara", logo: "/clients/poojara.png" },
  { name: "Fashion Factory", logo: "/clients/fashion-factory.png" },
  { name: "Osia Hypermart", logo: "/clients/osia-hypermart.png" },
  { name: "Ownd!", logo: "/clients/ownd.png" },
  { name: "Sirius Jewels", logo: "/clients/sirius-jewels.png" },
  { name: "Komo", logo: "/clients/komo.png" },
  { name: "Dakshin Bhojnam", logo: "/clients/dakshin-bhojnam.png" },
  { name: "Narayan Seva Sansthan", logo: "/clients/narayan-seva-sansthan.png" },
  { name: "Kaizen Hospital", logo: "/clients/kaizen-hospital.png" },
  { name: "Divyapath Campus", logo: "/clients/divyapath-campus.png" },
  { name: "Jannock Films", logo: "/clients/jannock-films.png" },
] as const;

function About() {
  return (
    <div className="bg-background">
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">About Us</span>
          <h1 className="font-display text-6xl md:text-9xl uppercase mt-4 leading-[0.9]">
            A media house <br />
            built in <span className="text-primary">Ahmedabad</span>.
          </h1>
          <p className="mt-10 max-w-2xl text-lg text-white/70 leading-relaxed">
            We're not a freelance collective. We're not a template agency. Gyani Media is a
            full-stack marketing and content operation — strategy, studio, media buying,
            and outdoor — under one roof, run by people who care about your P&amp;L.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-4xl uppercase mb-6">Our belief</h2>
            <p className="text-white/70 leading-relaxed">
              Local reach and global craft don't have to be a trade-off. We ship work that
              wins on Instagram at 9pm and looks great on a hoarding at 9am. Every campaign
              is measured against a single question: did it move the business?
            </p>
          </div>
          <div>
            <h2 className="font-display text-4xl uppercase mb-6">How we operate</h2>
            <p className="text-white/70 leading-relaxed">
              A senior team stays on your account from strategy through execution. No
              handoffs, no unbriefed juniors. The person who pitched you is the person who
              ships your reel.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">
            Leadership
          </span>
          <h2 className="font-display text-5xl md:text-6xl uppercase mt-4 mb-16">
            The Directors.
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {directors.map((d) => (
              <div key={d.name} className="surface-luxe card-lift rounded-md p-10 group hover:border-primary/60">
                <div className="size-24 rounded-md bg-gradient-to-br from-white via-zinc-300 to-zinc-500 text-black grid place-items-center font-display text-4xl mb-8 shadow-[0_14px_34px_-12px_rgba(255,255,255,0.35)]">
                  {d.initials}
                </div>
                <h3 className="font-display text-4xl uppercase tracking-wide">{d.name}</h3>
                <p className="text-white/55 uppercase tracking-[0.18em] text-xs mt-2 font-bold">
                  {d.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 border-b border-white/10 bg-white/[0.015]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-xs">
                Trusted By
              </span>
              <h2 className="font-display text-5xl md:text-6xl uppercase mt-4 leading-none">
                Our <span className="text-primary">Clients</span>.
              </h2>
            </div>
            <p className="text-sm text-white/60 max-w-md">
              From IPL franchises and global icons to Gujarat's fastest-growing brands — 21+
              names that trusted Gyani Media to scale their reach.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {clientsList.map((client) => {
              const isSvg = client.logo.endsWith(".svg");
              return (
                <div
                  key={client.name}
                  className="group flex flex-col items-center gap-2.5"
                  title={client.name}
                >
                  <div className="w-full aspect-[4/3] bg-white rounded-lg p-3 border border-[#cfc8ba] group-hover:border-primary card-lift flex items-center justify-center overflow-hidden">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      className={`max-h-[82%] max-w-[86%] object-contain object-center transition-transform duration-500 ${
                        isSvg
                          ? "group-hover:scale-105"
                          : "scale-[1.22] mix-blend-multiply group-hover:scale-[1.32]"
                      }`}
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-white/60 group-hover:text-primary transition-colors text-center font-bold leading-tight">
                    {client.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-8">
          Let's build something loud.
        </h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors min-h-11"
        >
          Start a Conversation <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}