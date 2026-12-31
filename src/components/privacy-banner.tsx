import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, X } from "lucide-react";

const CONSENT_KEY = "gyani_privacy_consent_v1";

export function PrivacyBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  function respond(choice: "accepted" | "essential") {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ choice, timestamp: new Date().toISOString() }),
      );
    } catch {
      // Ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Privacy and cookie notice"
      className="fixed bottom-4 left-4 right-4 md:right-auto md:max-w-md z-50 border border-white/15 bg-neutral-950/95 backdrop-blur-md p-5 shadow-2xl animate-reveal"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="size-5 text-primary shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Your Privacy Matters
            </h3>
            <button
              type="button"
              onClick={() => respond("essential")}
              aria-label="Dismiss privacy notice"
              className="text-white/40 hover:text-white transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-xs text-white/65 leading-relaxed">
            We use essential storage to remember your preferences and improve embedded reel
            playback. Read our{" "}
            <Link to="/privacy" className="text-primary underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>{" "}
            to learn how your data is protected.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => respond("accepted")}
              className="px-4 py-2 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => respond("essential")}
              className="px-4 py-2 border border-white/20 text-white/80 text-[10px] font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
