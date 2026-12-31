import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, Eye, MessageCircle, FileText, Trash2 } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — Gyani Media Pvt. Ltd." },
      {
        name: "description",
        content:
          "How Gyani Media Pvt. Ltd. collects, uses, protects, and manages your personal data and privacy preferences.",
      },
      { property: "og:title", content: "Privacy Policy — Gyani Media" },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

const sections = [
  {
    icon: Eye,
    title: "1. Information We Collect",
    body: [
      "When you submit an enquiry or book a consultation, we collect your name, phone/WhatsApp number, company name, selected service, approximate budget, and project brief.",
      "We also store essential technical preferences in your browser's local storage (such as your privacy banner choice and any draft reels added by an authorised editor).",
      "We do not sell, rent, or trade your personal information to third parties.",
    ],
  },
  {
    icon: FileText,
    title: "2. How We Use Your Information",
    body: [
      "To respond to your enquiries, prepare campaign proposals, and schedule strategy calls.",
      "To deliver digital marketing, content production, and outdoor advertising services you request.",
      "To maintain website security, prevent abuse, and improve site performance.",
      "To communicate service updates via WhatsApp or phone when you initiate contact.",
    ],
  },
  {
    icon: Lock,
    title: "3. Data Storage & Security",
    body: [
      "Form submissions and website content are stored securely using encrypted database infrastructure with role-based access control (Row Level Security).",
      "Only authorised Gyani Media administrators can view client enquiries, bookings, and CMS settings.",
      "All data in transit between your browser and our servers is encrypted over HTTPS.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "4. Third-Party Embeds & Links",
    body: [
      "Our Portfolio and Instagram pages may display embedded reels or link directly to Instagram, YouTube, Google Maps, and WhatsApp. Interacting with those external platforms is governed by their respective privacy policies.",
      "Clicking an Instagram handle on our site opens a live profile summary first before navigating away, giving you control over when you leave our website.",
    ],
  },
  {
    icon: Trash2,
    title: "5. Your Rights & Data Deletion",
    body: [
      "You have the right to request access to, correction of, or deletion of any personal data you have submitted through our website.",
      "You can clear your browser's cookies and local storage at any time to reset consent preferences.",
      "To exercise your rights under applicable Indian data protection laws (including the Digital Personal Data Protection Act), reach us on WhatsApp at +91 91065 72458.",
    ],
  },
];

function PrivacyPage() {
  return (
    <div className="bg-background">
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
            <ShieldCheck className="size-4" /> Legal &amp; Privacy
          </div>
          <h1 className="font-display text-6xl md:text-8xl uppercase mt-4 leading-[0.9]">
            Privacy <span className="text-primary">Policy</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-white/70 leading-relaxed">
            Your trust matters as much as your brand growth. Here is a clear, plain-language
            breakdown of how Gyani Media Pvt. Ltd. handles your information.
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-white/40">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto space-y-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <article
                key={section.title}
                className="border border-white/10 bg-white/[0.02] p-8 md:p-10 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="size-11 border border-white/15 bg-primary/10 text-primary grid place-items-center shrink-0">
                    <Icon className="size-5" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="font-display text-3xl uppercase tracking-wide">
                      {section.title}
                    </h2>
                    <ul className="space-y-3 text-sm md:text-base text-white/75 leading-relaxed list-disc list-inside">
                      {section.body.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="border border-primary/30 bg-primary/[0.05] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <MessageCircle className="size-6 text-primary shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-2xl uppercase">Privacy Questions?</h3>
                <p className="text-sm text-white/70 mt-1">
                  Message us on WhatsApp at{" "}
                  <a
                    href="https://wa.me/919106572458"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    +91 91065 72458
                  </a>{" "}
                  or visit us at{" "}
                  <a
                    href="https://share.google/6ApvEwNGwuuExkAEx"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    620, Sun Gravitas, Radio Mirchi Tower Road, Nr Shyamal Cross Road, Shyamal, Ahmedabad - 380015
                  </a>
                  .
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors shrink-0"
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-6 text-xs text-white/40 flex flex-wrap gap-6">
            <Link to="/terms" className="hover:text-primary underline underline-offset-4">
              Read Terms of Service
            </Link>
            <Link to="/" className="hover:text-primary underline underline-offset-4">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
