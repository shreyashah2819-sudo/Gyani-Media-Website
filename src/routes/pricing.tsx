import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-env";

export const Route = createFileRoute("/pricing")({
  component: Pricing,
  head: () => ({
    meta: [
      { title: "Pricing — Gyani Media" },
      { name: "description", content: "Transparent monthly pricing for digital marketing, content, and traditional advertising services in Ahmedabad." },
      { property: "og:title", content: "Pricing — Gyani Media" },
      { property: "og:description", content: "Starter, Growth, and Scale packages built for Indian brands." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
});

type Plan = {
  id: string;
  name: string;
  tagline: string | null;
  price_inr: number;
  period: string;
  features: string[];
  cta_label: string;
  is_highlighted: boolean;
};

function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function Pricing() {
  const [plans, setPlans] = useState<Plan[] | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setPlans([]);
      return;
    }
    supabase
      .from("pricing_plans")
      .select("id,name,tagline,price_inr,period,features,cta_label,is_highlighted")
      .eq("is_active", true)
      .order("sort_order")
      .then(({ data }) => setPlans((data ?? []) as Plan[]));
  }, []);

  return (
    <div className="bg-background">
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Pricing</span>
          <h1 className="font-display text-6xl md:text-9xl uppercase mt-4 leading-[0.9]">
            Straight <span className="text-primary">Pricing</span>.
          </h1>
          <p className="mt-10 max-w-2xl text-lg text-white/70">
            No hidden retainers. No surprise line items. Pick a package or ask us to build one around your goals.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {(plans ?? []).map((p) => (
            <div
              key={p.id}
              className={`relative border p-8 flex flex-col ${
                p.is_highlighted
                  ? "border-primary bg-primary/[0.06] md:-my-4"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {p.is_highlighted && (
                <div className="absolute -top-3 left-8 inline-flex items-center gap-1.5 px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest">
                  <Sparkles className="size-3" /> Most Popular
                </div>
              )}
              <h3 className="font-display text-3xl uppercase">{p.name}</h3>
              {p.tagline && <p className="text-sm text-white/60 mt-2">{p.tagline}</p>}
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-6xl leading-none">{formatINR(p.price_inr)}</span>
                <span className="text-sm text-white/50 pb-2">{p.period}</span>
              </div>
              <ul className="mt-8 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check className="size-4 text-primary mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 font-bold uppercase tracking-widest text-xs min-h-11 ${
                  p.is_highlighted
                    ? "bg-primary text-primary-foreground hover:bg-white"
                    : "border border-white/20 text-white hover:border-primary hover:text-primary"
                }`}
              >
                {p.cta_label} <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ))}
          {plans && plans.length === 0 && (
            <p className="col-span-full text-center py-24 text-white/40">
              Pricing plans coming soon. WhatsApp us for a custom quote.
            </p>
          )}
        </div>
      </section>

      <section className="px-6 py-24 border-t border-white/10 text-center">
        <h2 className="font-display text-5xl md:text-7xl uppercase mb-6">
          Need something <span className="text-primary">custom</span>?
        </h2>
        <p className="text-white/60 max-w-lg mx-auto mb-10">
          Every brand is different. Tell us your goals and we'll put together a package that fits your budget.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm min-h-11"
        >
          Get a Custom Quote <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}