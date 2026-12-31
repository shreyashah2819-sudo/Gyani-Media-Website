import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-env";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Gyani Media" },
      {
        name: "description",
        content:
          "Get in touch with Gyani Media. WhatsApp +91 91065 72458 or visit our office at 620, Sun Gravitas, Radio Mirchi Tower Road, Nr Shyamal Cross Road, Shyamal, Ahmedabad - 380015.",
      },
      { property: "og:title", content: "Contact — Gyani Media" },
      { property: "og:description", content: "Book a call, start a project, or drop by our Ahmedabad studio." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(6, "Phone required").max(20),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().max(80).optional().or(z.literal("")),
  budget: z.string().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please tell us a bit more").max(1000),
});

function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const formEl = e.currentTarget;
    const values = Object.fromEntries(form.entries());
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setSending(true);
    const { name, phone, company, service, budget, message } = parsed.data;
    if (isSupabaseConfigured()) {
      // Save to database so admin sees it in Bookings.
      const { error } = await supabase.from("inquiries").insert({
        name, email: "", phone,
        company: company || null,
        service: service || null,
        budget: budget || null,
        message,
      });
      if (error) {
        toast.error("Couldn't save inquiry: " + error.message);
        setSending(false);
        return;
      }
    }
    const text = encodeURIComponent(
      `Hi Gyani Media,\n\nName: ${name}\nPhone: ${phone}\nCompany: ${company || "-"}\nService: ${service || "-"}\nBudget: ${budget || "-"}\n\n${message}`,
    );
    // Route the enquiry to WhatsApp (business number).
    window.open(`https://wa.me/919106572458?text=${text}`, "_blank", "noopener,noreferrer");
    toast.success("Inquiry saved. Opening WhatsApp…");
    formEl.reset();
    setSending(false);
  };

  return (
    <div className="bg-background">
      <section className="px-6 pt-24 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Contact</span>
          <h1 className="font-display text-6xl md:text-9xl uppercase mt-4 leading-[0.9]">
            Let's <span className="text-primary">Talk</span>.
          </h1>
          <p className="mt-10 max-w-2xl text-lg text-white/70">
            Tell us about your brand and what you'd like to build. We reply within a few hours during working days.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 grid md:grid-cols-5 gap-12 max-w-7xl mx-auto">
        <div className="md:col-span-2 space-y-6">
          <ContactRow icon={<MapPin />} label="Office">
            <a
              href="https://share.google/6ApvEwNGwuuExkAEx"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
            >
              620, Sun Gravitas, Radio Mirchi Tower Road, Nr Shyamal Cross Road, Shyamal, Ahmedabad - 380015
            </a>
          </ContactRow>
          <ContactRow icon={<Phone />} label="Phone / WhatsApp">
            <a href="https://wa.me/919106572458" target="_blank" rel="noreferrer" className="hover:text-primary">+91 91065 72458</a>
          </ContactRow>
          <a
            href="https://wa.me/919106572458"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] text-white font-bold uppercase tracking-widest text-xs min-h-11"
          >
            <MessageCircle className="size-4" /> WhatsApp Us Directly
          </a>
        </div>

        <form
          onSubmit={onSubmit}
          className="md:col-span-3 surface-luxe rounded-md p-8 md:p-10 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field name="name" label="Name" required />
            <Field name="phone" label="Phone" required />
            <Field name="company" label="Company" />
            <Field name="service" label="Service Required" />
            <Field name="budget" label="Budget (INR)" />
          </div>
          <label className="block">
            <span className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">
              Message *
            </span>
            <textarea
              name="message"
              rows={5}
              required
              maxLength={1000}
              className="w-full bg-transparent border border-white/15 focus:border-primary outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
              placeholder="What are you trying to build?"
            />
          </label>
          <label className="flex items-start gap-3 text-xs text-white/65 cursor-pointer">
            <input
              type="checkbox"
              name="privacy_consent"
              required
              defaultChecked
              className="mt-0.5 accent-[#f5c542]"
            />
            <span>
              I agree to the{" "}
              <Link to="/privacy" className="text-primary underline underline-offset-2 hover:text-white">
                Privacy Policy
              </Link>{" "}
              and consent to Gyani Media storing this enquiry to respond to me.
            </span>
          </label>
          <button
            type="submit"
            disabled={sending}
            className="w-full sm:w-auto px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors disabled:opacity-60 min-h-11"
          >
            {sending ? "Sending…" : "Send Enquiry"}
          </button>
        </form>
      </section>

      <section className="border-t border-white/10">
        <iframe
          title="Gyani Media Pvt. Ltd. Office Location"
          src="https://www.google.com/maps?q=Gyani+Media+Pvt+Ltd+620+Sun+Gravitas+Shyamal+Ahmedabad+380015&output=embed"
          className="w-full h-[420px] grayscale contrast-125"
          loading="lazy"
        />
      </section>
    </div>
  );
}

function Field({
  name, label, type = "text", required = false,
}: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">
        {label}{required && " *"}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={255}
        className="w-full bg-transparent border border-white/15 focus:border-primary outline-none px-4 py-3 text-sm text-white placeholder:text-white/30"
      />
    </label>
  );
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="size-10 border border-white/15 grid place-items-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{label}</div>
        <div className="text-white/85">{children}</div>
      </div>
    </div>
  );
}