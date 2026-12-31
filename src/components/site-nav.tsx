import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/instagram", label: "Our Social Media" },
  { to: "/studio", label: "Studio" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-xl border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#e9e5dc]/92 border-[#cfc8ba] shadow-[0_6px_28px_-14px_rgba(21,20,17,0.18)]"
          : "bg-[#e9e5dc]/70 border-transparent"
      }`}
    >
      <Link to="/" className="flex items-center gap-2.5 group">
        <img
          src="/icon-512.png"
          alt="Gyani Media logo"
          width={40}
          height={40}
          className="size-10 rounded-full object-cover ring-1 ring-primary/40 group-hover:ring-primary transition"
        />
        <span className="font-display text-2xl tracking-wider uppercase group-hover:text-primary transition-colors">
          Gyani Media
        </span>
      </Link>
      <div className="hidden lg:flex gap-6 xl:gap-8 text-xs xl:text-sm uppercase tracking-widest font-bold">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="nav-link-fx hover:text-primary transition-colors"
            activeProps={{ className: "text-primary" }}
            activeOptions={{ exact: l.to === "/" }}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <Link
        to="/contact"
        className="btn-shine-fx hidden lg:inline-flex px-5 py-2.5 bg-primary text-primary-foreground font-bold text-xs uppercase tracking-tighter rounded-full hover:scale-105 transition-transform"
      >
        Book Appointment
      </Link>
      <button
        aria-label="Toggle menu"
        className="lg:hidden p-2 -mr-2"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {open && (
        <div className="lg:hidden absolute top-full inset-x-0 bg-background border-b border-white/10 flex flex-col p-6 gap-4 animate-reveal">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-display text-3xl uppercase tracking-wider hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex justify-center px-5 py-3 bg-primary text-primary-foreground font-bold text-xs uppercase tracking-tighter rounded-full"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
}