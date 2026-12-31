import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-[#cfc8ba] bg-[#dfd9cd]">
      <div className="gold-divider w-full opacity-80" aria-hidden />
      <div className="max-w-7xl mx-auto px-6 py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/icon-512.png"
              alt="Gyani Media logo"
              width={44}
              height={44}
              className="size-11 rounded-full object-cover ring-1 ring-primary/40"
            />
            <span className="font-display text-2xl tracking-wider uppercase">Gyani Media</span>
          </Link>
          <p className="mt-6 max-w-md text-white/60 text-sm leading-relaxed">
            Ahmedabad's powerhouse for digital dominance, cinematic content, and city-wide outdoor advertising. Building brands that don't get scrolled past.
          </p>
          <div className="mt-8 space-y-3 text-sm text-white/70">
            <a
              href="https://share.google/6ApvEwNGwuuExkAEx"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-primary transition-colors"
            >
              <MapPin className="size-4 mt-0.5 text-primary shrink-0" />
              <span>620, Sun Gravitas, Radio Mirchi Tower Road, Nr Shyamal Cross Road, Shyamal, Ahmedabad - 380015</span>
            </a>
            <a href="https://wa.me/919106572458" className="flex items-center gap-3 hover:text-primary">
              <Phone className="size-4 text-primary" /> +91 91065 72458
            </a>
            <Link
              to="/instagram"
              className="flex items-center gap-3 hover:text-primary transition-colors"
            >
              <Instagram className="size-4 text-primary" /> @amdavad.media · Follow us
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-white/40 mb-5">Navigate</h4>
          <ul className="space-y-3 text-sm">
            {[
              ["/", "Home"],
              ["/services", "Services"],
              ["/portfolio", "Work & Reels"],
              ["/instagram", "Our Social Media"],
              ["/studio", "Studio"],
              ["/about", "About Us"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-primary transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-white/40 mb-5">Services</h4>
          <ul className="space-y-3 text-sm">
            <li>Performance Marketing</li>
            <li>Meta &amp; Google Ads</li>
            <li>Reel &amp; Product Shoots</li>
            <li>Hoardings &amp; OOH</li>
            <li>Rickshaw Branding</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/40">
          <p>© {new Date().getFullYear()} Gyani Media Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}