import { createFileRoute, Link } from "@tanstack/react-router";
import { FileCheck2 } from "lucide-react";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service — Gyani Media Pvt. Ltd." },
      {
        name: "description",
        content: "Terms and conditions for using the Gyani Media Pvt. Ltd. website and services.",
      },
      { property: "og:title", content: "Terms of Service — Gyani Media" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
});

const clauses = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing or using the Gyani Media Pvt. Ltd. website, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please discontinue use of the site.",
  },
  {
    title: "2. Services & Project Proposals",
    content:
      "Information, packages, and pricing listed on this website are provided for general reference. Final scope, timelines, deliverables, and fees are governed by the signed agreement or statement of work issued for your campaign.",
  },
  {
    title: "3. Intellectual Property & Portfolio Usage",
    content:
      "All branding, copy, graphics, reels, photography, and videos published on this site belong to Gyani Media Pvt. Ltd. or our respective clients and partners. Unless agreed otherwise in writing, Gyani Media may showcase completed non-confidential work in our portfolio.",
  },
  {
    title: "4. Third-Party Platforms",
    content:
      "Our website integrates with or links to external platforms such as Instagram, YouTube, WhatsApp, and Google Maps. We are not responsible for the availability, policies, or content of third-party services.",
  },
  {
    title: "5. Limitation of Liability",
    content:
      "We strive to keep all content and live profile metrics accurate and up to date. However, Gyani Media Pvt. Ltd. makes no warranty that external APIs or embedded media will remain uninterrupted at all times.",
  },
  {
    title: "6. Governing Law",
    content:
      "These terms are governed by the laws of India. Any disputes arising in connection with this website or our services shall be subject to the exclusive jurisdiction of the courts in Ahmedabad, Gujarat.",
  },
];

function TermsPage() {
  return (
    <div className="bg-background">
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
            <FileCheck2 className="size-4" /> Legal
          </div>
          <h1 className="font-display text-6xl md:text-8xl uppercase mt-4 leading-[0.9]">
            Terms of <span className="text-primary">Service</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-white/70 leading-relaxed">
            Simple, fair terms governing the use of Gyani Media's website and digital services.
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-white/40">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto space-y-6">
          {clauses.map((c) => (
            <article key={c.title} className="border border-white/10 bg-white/[0.02] p-8">
              <h2 className="font-display text-3xl uppercase tracking-wide">{c.title}</h2>
              <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed">{c.content}</p>
            </article>
          ))}

          <div className="pt-6 text-xs text-white/40 flex flex-wrap gap-6">
            <Link to="/privacy" className="hover:text-primary underline underline-offset-4">
              View Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-primary underline underline-offset-4">
              Contact Legal Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
