import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  LogOut, Trash2, Upload, Plus, Save, Search, Eye, EyeOff, ArrowUp, ArrowDown,
  Image as ImageIcon, Instagram, BarChart3, Package, Users, MessageSquareQuote, Tag,
  Calendar, Home, ExternalLink, HelpCircle, Menu, X, Check, Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminDashboard,
  head: () => ({
    meta: [
      { title: "CMS Dashboard — Gyani Media" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

type Tab =
  | "welcome" | "arsenal" | "portfolio" | "instagram" | "stats" | "services"
  | "testimonials" | "pricing" | "appointments" | "admins";

const TABS: {
  id: Tab; label: string; icon: React.ComponentType<{ className?: string }>;
  hint: string;
}[] = [
  { id: "welcome",      label: "Home",         icon: Home,              hint: "Quick overview" },
  { id: "arsenal",      label: "The Arsenal",  icon: Sparkles,          hint: "Homepage service pillars" },
  { id: "portfolio",    label: "Portfolio",    icon: ImageIcon,         hint: "Photos & work samples" },
  { id: "instagram",    label: "Instagram",    icon: Instagram,         hint: "IG profiles & followers" },
  { id: "stats",        label: "Stats",        icon: BarChart3,         hint: "Big numbers on the homepage" },
  { id: "services",     label: "Services",     icon: Package,           hint: "What you offer & pricing" },
  { id: "pricing",      label: "Pricing",      icon: Tag,               hint: "Monthly packages shown on /pricing" },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote,hint: "Client quotes" },
  { id: "appointments", label: "Bookings",     icon: Calendar,          hint: "Contact form submissions & appointments" },
  { id: "admins",       label: "Admins",       icon: Users,             hint: "Who can access this dashboard" },
];

function AdminDashboard() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("welcome");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) { navigate({ to: "/auth" }); return; }
      const { data } = await supabase.from("user_roles")
        .select("role").eq("user_id", userData.user.id).eq("role", "admin").maybeSingle();
      setIsAdmin(!!data);
    })();
  }, [navigate]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  if (isAdmin === null) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-white/60">Loading dashboard…</div>;
  }
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6 text-center">
        <div className="max-w-sm">
          <h1 className="font-display text-4xl uppercase">Not Authorized</h1>
          <p className="mt-3 text-white/60 text-sm">Your account isn't an admin yet. Ask an existing admin to grant you access.</p>
          <button onClick={signOut} className="mt-6 text-primary text-xs uppercase tracking-widest hover:underline">Sign out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 fixed md:sticky top-0 md:top-0 left-0 z-40 h-screen w-72 bg-black border-r border-white/10 flex flex-col transition-transform`}>
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="text-primary font-bold uppercase text-[10px] tracking-widest">Control Panel</span>
            <h1 className="font-display text-2xl uppercase leading-none mt-1">Gyani CMS</h1>
          </div>
          <button className="md:hidden text-white/60" onClick={() => setMobileOpen(false)}><X className="size-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => { setTab(t.id); setMobileOpen(false); }}
                className={`w-full flex items-start gap-3 px-3 py-2.5 rounded text-left transition-colors ${
                  active ? "bg-primary text-primary-foreground" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}>
                <Icon className="size-5 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="font-bold text-sm uppercase tracking-wider">{t.label}</div>
                  <div className={`text-[10px] mt-0.5 truncate ${active ? "text-primary-foreground/80" : "text-white/40"}`}>{t.hint}</div>
                </div>
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10 space-y-1">
          <Link to="/" className="w-full flex items-center gap-3 px-3 py-2 rounded text-white/60 hover:bg-white/5 hover:text-white text-sm">
            <ExternalLink className="size-4" /> View live site
          </Link>
          <button onClick={signOut} className="w-full flex items-center gap-3 px-3 py-2 rounded text-red-400 hover:bg-red-500/10 text-sm">
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </aside>

      {mobileOpen && <div className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="md:hidden border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-20 bg-background/90 backdrop-blur">
          <button onClick={() => setMobileOpen(true)} className="p-2 -ml-2"><Menu className="size-5" /></button>
          <h1 className="font-display text-xl uppercase">Gyani CMS</h1>
          <div className="w-8" />
        </header>
        <main className="p-4 md:p-8 max-w-5xl mx-auto">
          {tab === "welcome" && <Welcome onGo={setTab} />}
          {tab === "arsenal" && <ArsenalCMS />}
          {tab === "portfolio" && <PortfolioCMS />}
          {tab === "instagram" && <InstagramCMS />}
          {tab === "stats" && <StatsCMS />}
          {tab === "services" && <ServicesCMS />}
          {tab === "testimonials" && <TestimonialsCMS />}
          {tab === "pricing" && <PricingCMS />}
          {tab === "appointments" && <AppointmentsCMS />}
          {tab === "admins" && <AdminsCMS />}
        </main>
      </div>
    </div>
  );
}

/* =========================================================================
   Welcome
   ========================================================================= */
function Welcome({ onGo }: { onGo: (t: Tab) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-primary font-bold uppercase text-[10px] tracking-widest">Welcome</span>
        <h2 className="font-display text-4xl md:text-5xl uppercase leading-none mt-2">Manage your entire website from one place.</h2>
        <p className="text-white/60 mt-3 max-w-2xl">Pick a section from the left sidebar. Every change you save is live on the website within seconds.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {TABS.filter(t => t.id !== "welcome").map(t => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => onGo(t.id)} className="text-left border border-white/10 p-5 hover:border-primary hover:bg-white/[0.03] transition-colors group">
              <Icon className="size-6 text-primary" />
              <div className="font-display text-2xl uppercase mt-3 group-hover:text-primary">{t.label}</div>
              <div className="text-xs text-white/50 mt-1">{t.hint}</div>
            </button>
          );
        })}
      </div>
      <div className="border border-white/10 bg-white/[0.02] p-5 rounded">
        <div className="flex gap-3">
          <HelpCircle className="size-5 text-primary shrink-0 mt-0.5" />
          <div className="text-sm text-white/70">
            <div className="font-bold text-white mb-1">Quick tips</div>
            <ul className="space-y-1 list-disc list-inside text-white/60">
              <li>Click any section on the left to start editing.</li>
              <li>Use <span className="text-primary font-bold">Show</span> / <span className="text-white/60 font-bold">Hide</span> to toggle items on the website without deleting them.</li>
              <li>Use the up / down arrows to reorder items.</li>
              <li>Every edit saves to your database — no coding needed.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Reusable primitives
   ========================================================================= */
const inputCls = "w-full bg-white/5 border border-white/15 rounded px-3 py-2.5 text-sm focus:border-primary focus:bg-white/[0.07] outline-none transition-colors";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/60 mb-1.5 font-bold">
        {label}
        {hint && <span className="normal-case tracking-normal font-normal text-white/40 text-[10px]">— {hint}</span>}
      </span>
      {children}
    </label>
  );
}

function SectionHeader({ title, subtitle, onAdd, addLabel = "Add New", search, onSearch, count }:
  { title: string; subtitle: string; onAdd?: () => void; addLabel?: string; search?: string; onSearch?: (v: string) => void; count?: number }) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl uppercase leading-none">{title}</h2>
          <p className="text-sm text-white/60 mt-2 max-w-xl">{subtitle}</p>
        </div>
        {onAdd && (
          <button onClick={onAdd} className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:scale-[1.02] transition-transform">
            <Plus className="size-4" /> {addLabel}
          </button>
        )}
      </div>
      {onSearch !== undefined && (
        <div className="mt-4 flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search…" className={inputCls + " pl-9"} />
          </div>
          {typeof count === "number" && <span className="text-xs text-white/40 uppercase tracking-widest">{count} item{count === 1 ? "" : "s"}</span>}
        </div>
      )}
    </div>
  );
}

function VisibilityBadge({ active }: { active: boolean }) {
  return active
    ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 text-[10px] font-bold uppercase tracking-widest"><Eye className="size-3" /> Live</span>
    : <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-white/50 text-[10px] font-bold uppercase tracking-widest"><EyeOff className="size-3" /> Hidden</span>;
}

function CardActions({ dirty, onSave, onToggle, active, onDelete, onUp, onDown }: {
  dirty: boolean; onSave: () => void; onToggle?: () => void; active?: boolean; onDelete: () => void;
  onUp?: () => void; onDown?: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
      <button onClick={onSave} disabled={!dirty}
        className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
          dirty ? "bg-primary text-primary-foreground hover:bg-white" : "bg-white/10 text-white/40 cursor-not-allowed"
        }`}>
        {dirty ? <><Save className="size-4" /> Save changes</> : <><Check className="size-4" /> Saved</>}
      </button>
      {onToggle && (
        <button onClick={onToggle} className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 text-xs font-bold uppercase tracking-widest hover:border-primary hover:text-primary">
          {active ? <><EyeOff className="size-4" /> Hide</> : <><Eye className="size-4" /> Show</>}
        </button>
      )}
      {onUp && <button onClick={onUp} title="Move up" className="p-2 border border-white/15 hover:border-primary hover:text-primary"><ArrowUp className="size-4" /></button>}
      {onDown && <button onClick={onDown} title="Move down" className="p-2 border border-white/15 hover:border-primary hover:text-primary"><ArrowDown className="size-4" /></button>}
      <div className="flex-1" />
      <button onClick={onDelete} className="inline-flex items-center gap-2 px-4 py-2 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-widest hover:bg-red-500/10">
        <Trash2 className="size-4" /> Delete
      </button>
    </div>
  );
}

async function uploadImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("cms-media").upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  return supabase.storage.from("cms-media").getPublicUrl(path).data.publicUrl;
}

function ImageField({ value, onChange, aspect = "square" }: { value: string | null; onChange: (url: string) => void; aspect?: "square" | "landscape" }) {
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  async function handleFiles(files: FileList | null) {
    const file = files?.[0]; if (!file) return;
    setBusy(true);
    try { const url = await uploadImage(file); onChange(url); toast.success("Image uploaded"); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Upload failed"); }
    finally { setBusy(false); }
  }
  const box = aspect === "square" ? "aspect-square" : "aspect-video";
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className={`${box} w-32 shrink-0 relative border-2 border-dashed ${dragOver ? "border-primary bg-primary/10" : "border-white/15"} rounded overflow-hidden bg-white/5 flex items-center justify-center`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}>
        {value ? <img src={value} alt="" className="size-full object-cover" /> : <ImageIcon className="size-8 text-white/30" />}
      </div>
      <div className="flex-1 space-y-2">
        <label className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 text-xs font-bold uppercase tracking-widest cursor-pointer hover:border-primary hover:text-primary">
          <Upload className="size-3.5" /> {busy ? "Uploading…" : value ? "Replace image" : "Upload image"}
          <input type="file" accept="image/*" onChange={(e) => { handleFiles(e.target.files); e.target.value = ""; }} className="hidden" />
        </label>
        <div className="text-[10px] text-white/40 uppercase tracking-widest">or paste an image URL</div>
        <input type="url" value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="https://…" className={inputCls + " text-xs"} />
      </div>
    </div>
  );
}

/* =========================================================================
   Reusable dirty-tracking hook per row
   ========================================================================= */
function useRowState<T extends { id: string }>(initial: T[]) {
  const [rows, setRows] = useState<T[]>(initial);
  const [dirty, setDirty] = useState<Record<string, boolean>>({});
  const set = useCallback((next: T[]) => { setRows(next); setDirty({}); }, []);
  const patch = useCallback((id: string, p: Partial<T>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...p } : r)));
    setDirty((d) => ({ ...d, [id]: true }));
  }, []);
  const clearDirty = useCallback((id: string) => setDirty((d) => { const { [id]: _, ...rest } = d; return rest; }), []);
  return { rows, setRows: set, patch, dirty, clearDirty };
}

/* =========================================================================
   Arsenal (homepage service pillars)
   ========================================================================= */
type Pillar = { id: string; slug: string; title: string; tagline: string; accent: string; items: string[]; sort_order: number; is_active: boolean };

function ArsenalCMS() {
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<Pillar>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("arsenal_pillars").select("*").order("sort_order");
    setRows((data ?? []) as Pillar[]);
  }, [setRows]);
  useEffect(() => { load(); }, [load]);

  async function save(item: Pillar) {
    const { error } = await supabase.from("arsenal_pillars").update({
      slug: item.slug, title: item.title, tagline: item.tagline, accent: item.accent,
      items: item.items, sort_order: item.sort_order, is_active: item.is_active,
    }).eq("id", item.id);
    if (error) return toast.error(error.message);
    toast.success("Saved"); clearDirty(item.id);
  }
  async function add() {
    const slug = `pillar-${Date.now().toString(36)}`;
    const { error } = await supabase.from("arsenal_pillars").insert({ slug, title: "New Pillar", tagline: "Short punchy tagline.", accent: "primary", items: [], sort_order: rows.length + 1 });
    if (error) return toast.error(error.message); load();
  }
  async function remove(id: string) { if (!confirm("Delete this pillar?")) return; await supabase.from("arsenal_pillars").delete().eq("id", id); load(); }
  async function toggle(item: Pillar) { const next = !item.is_active; await supabase.from("arsenal_pillars").update({ is_active: next }).eq("id", item.id); patch(item.id, { is_active: next } as Partial<Pillar>); clearDirty(item.id); }
  async function move(item: Pillar, dir: -1 | 1) {
    const sorted = [...rows].sort((a, b) => a.sort_order - b.sort_order);
    const idx = sorted.findIndex(r => r.id === item.id);
    const target = sorted[idx + dir]; if (!target) return;
    await Promise.all([
      supabase.from("arsenal_pillars").update({ sort_order: target.sort_order }).eq("id", item.id),
      supabase.from("arsenal_pillars").update({ sort_order: item.sort_order }).eq("id", target.id),
    ]);
    load();
  }

  return (
    <div>
      <SectionHeader title="The Arsenal" subtitle="The service pillars shown on your homepage. Each card has a title, tagline, colour accent, and bullet points." onAdd={add} addLabel="Add Pillar" />
      {rows.length === 0 && <EmptyState label="No pillars yet" hint="Click 'Add Pillar' to create your first homepage card." />}
      <div className="space-y-4">
        {rows.map((p, i) => (
          <div key={p.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-white/30 text-xs font-mono">#{p.sort_order}</span>
                <h3 className="font-display text-xl uppercase truncate">{p.title || "Untitled"}</h3>
                <span className={`size-4 rounded-sm bg-${p.accent}`} title={p.accent} />
              </div>
              <VisibilityBadge active={p.is_active} />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <Field label="Title"><input value={p.title} onChange={(e) => patch(p.id, { title: e.target.value })} className={inputCls} /></Field>
              <Field label="Accent colour">
                <select value={p.accent} onChange={(e) => patch(p.id, { accent: e.target.value })} className={inputCls}>
                  <option value="primary">Yellow (primary)</option>
                  <option value="brand-blue">Blue</option>
                  <option value="brand-orange">Orange</option>
                </select>
              </Field>
            </div>
            <Field label="Tagline"><input value={p.tagline} onChange={(e) => patch(p.id, { tagline: e.target.value })} className={inputCls} placeholder="One-line pitch." /></Field>
            <Field label="Bullet points" hint="One item per line (first 4 show on homepage)">
              <textarea rows={6} value={p.items.join("\n")} onChange={(e) => patch(p.id, { items: e.target.value.split("\n").map(s => s.trimStart()).filter(Boolean) })} className={inputCls} placeholder={"Teaser & Trailer Cuts\nSong Promotion\nCelebrity Interviews"} />
            </Field>
            <CardActions dirty={!!dirty[p.id]} onSave={() => save(p)} onDelete={() => remove(p.id)}
              onToggle={() => toggle(p)} active={p.is_active}
              onUp={i > 0 ? () => move(p, -1) : undefined} onDown={i < rows.length - 1 ? () => move(p, 1) : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Portfolio
   ========================================================================= */
type Portfolio = { id: string; title: string; category: string; description: string | null; image_url: string; video_url?: string | null; tags: string[]; sort_order: number; is_active: boolean };

function PortfolioCMS() {
  const [q, setQ] = useState("");
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<Portfolio>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("portfolio_items").select("*").order("sort_order");
    setRows((data ?? []) as Portfolio[]);
  }, [setRows]);
  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => rows.filter(r => (r.title + r.category + (r.tags?.join(" ") || "")).toLowerCase().includes(q.toLowerCase())), [rows, q]);

  async function add() {
    const { error } = await supabase.from("portfolio_items").insert({ title: "New Portfolio Item", category: "Social Content", image_url: "", sort_order: rows.length + 1 });
    if (error) return toast.error(error.message);
    load();
  }
  async function save(item: Portfolio) {
    const { error } = await supabase.from("portfolio_items").update({
      title: item.title, category: item.category, description: item.description,
      image_url: item.image_url, video_url: item.video_url || null, tags: item.tags, sort_order: item.sort_order, is_active: item.is_active,
    } as never).eq("id", item.id);
    if (error) return toast.error(error.message);
    toast.success("Saved");
    clearDirty(item.id);
  }
  async function remove(id: string) {
    if (!confirm("Delete this portfolio item? This cannot be undone.")) return;
    const { error } = await supabase.from("portfolio_items").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted"); load();
  }
  async function toggle(item: Portfolio) {
    const next = !item.is_active;
    const { error } = await supabase.from("portfolio_items").update({ is_active: next }).eq("id", item.id);
    if (error) return toast.error(error.message);
    patch(item.id, { is_active: next } as Partial<Portfolio>); clearDirty(item.id);
    toast.success(next ? "Now visible on site" : "Hidden from site");
  }
  async function move(item: Portfolio, dir: -1 | 1) {
    const sorted = [...rows].sort((a, b) => a.sort_order - b.sort_order);
    const idx = sorted.findIndex(r => r.id === item.id);
    const target = sorted[idx + dir]; if (!target) return;
    await Promise.all([
      supabase.from("portfolio_items").update({ sort_order: target.sort_order }).eq("id", item.id),
      supabase.from("portfolio_items").update({ sort_order: item.sort_order }).eq("id", target.id),
    ]);
    load();
  }

  return (
    <div>
      <SectionHeader title="Portfolio" subtitle="Show off your best work. Add, edit, reorder, or hide items — changes appear on your Portfolio page instantly." onAdd={add} addLabel="Add Item" search={q} onSearch={setQ} count={rows.length} />
      {rows.length === 0 && <EmptyState label="No portfolio items yet" hint="Click 'Add Item' to add your first project." />}
      <div className="space-y-4">
        {filtered.map((item, i) => (
          <div key={item.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-white/30 text-xs font-mono">#{item.sort_order}</span>
                <h3 className="font-display text-xl uppercase truncate">{item.title || "Untitled"}</h3>
              </div>
              <VisibilityBadge active={item.is_active} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Image" hint="Drag & drop or click to upload"><ImageField value={item.image_url} onChange={(url) => patch(item.id, { image_url: url })} aspect="landscape" /></Field>
              <div className="space-y-3">
                <Field label="Title"><input value={item.title} onChange={(e) => patch(item.id, { title: e.target.value })} className={inputCls} /></Field>
                <Field label="Category">
                  <select value={item.category} onChange={(e) => patch(item.id, { category: e.target.value })} className={inputCls}>
                    {["Social Content", "Traditional Ad", "Product Shoot", "Studio Production"].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Tags" hint="Separate with commas">
                  <input value={item.tags?.join(", ") ?? ""} onChange={(e) => patch(item.id, { tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} className={inputCls} placeholder="reel, fashion, campaign" />
                </Field>
              </div>
            </div>
            <Field label="Running Reel Video URL" hint="Paste an Instagram Reel, YouTube Short, or direct MP4 URL">
              <input value={item.video_url ?? ""} onChange={(e) => patch(item.id, { video_url: e.target.value })} className={inputCls} placeholder="https://www.instagram.com/reel/... or https://.../reel.mp4" />
            </Field>
            <Field label="Description" hint="Short blurb (optional)"><textarea value={item.description ?? ""} onChange={(e) => patch(item.id, { description: e.target.value })} rows={2} className={inputCls} /></Field>
            <CardActions dirty={!!dirty[item.id]} onSave={() => save(item)} onDelete={() => remove(item.id)}
              onToggle={() => toggle(item)} active={item.is_active}
              onUp={i > 0 ? () => move(item, -1) : undefined} onDown={i < filtered.length - 1 ? () => move(item, 1) : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Instagram
   ========================================================================= */
type IG = { id: string; handle: string; display_name: string; url: string; avatar_url: string | null; bio: string | null; followers: number; following_count?: number; posts_count?: number; engagement_rate?: number; avg_reel_views?: number; is_verified?: boolean; category?: string | null; sort_order: number; is_active: boolean };

function InstagramCMS() {
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<IG>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("instagram_profiles").select("*").order("sort_order");
    setRows((data ?? []) as IG[]);
  }, [setRows]);
  useEffect(() => { load(); }, [load]);

  async function save(item: IG) {
    const { error } = await supabase.from("instagram_profiles").update({
      handle: item.handle, display_name: item.display_name, url: item.url, avatar_url: item.avatar_url,
      bio: item.bio, followers: item.followers,
      following_count: item.following_count ?? 0,
      posts_count: item.posts_count ?? 0,
      engagement_rate: item.engagement_rate ?? 0,
      avg_reel_views: item.avg_reel_views ?? 0,
      is_verified: Boolean(item.is_verified),
      category: item.category || null,
      sort_order: item.sort_order, is_active: item.is_active,
    } as never).eq("id", item.id);
    if (error) return toast.error(error.message);
    toast.success("Saved"); clearDirty(item.id);
  }
  async function add() {
    const { error } = await supabase.from("instagram_profiles").insert({ handle: "new_handle", display_name: "New Profile", url: "https://instagram.com/", sort_order: rows.length + 1 });
    if (error) return toast.error(error.message);
    load();
  }
  async function remove(id: string) {
    if (!confirm("Delete this profile?")) return;
    await supabase.from("instagram_profiles").delete().eq("id", id); load();
  }
  async function toggle(item: IG) {
    const next = !item.is_active;
    await supabase.from("instagram_profiles").update({ is_active: next }).eq("id", item.id);
    patch(item.id, { is_active: next } as Partial<IG>); clearDirty(item.id);
  }

  return (
    <div>
      <SectionHeader title="Instagram Profiles" subtitle="Clickable handles appear on /instagram with live profile modals. Connect INSTAGRAM_ACCESS_TOKEN for automatic live API syncing." onAdd={add} addLabel="Add Profile" />
      {rows.length === 0 && <EmptyState label="No Instagram profiles yet" hint="Add your first handle." />}
      <div className="grid md:grid-cols-2 gap-4">
        {rows.map((item) => (
          <div key={item.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl uppercase truncate">@{item.handle}</h3>
              <VisibilityBadge active={item.is_active} />
            </div>
            <Field label="Profile Picture"><ImageField value={item.avatar_url} onChange={(url) => patch(item.id, { avatar_url: url })} /></Field>
            <Field label="Display Name"><input value={item.display_name} onChange={(e) => patch(item.id, { display_name: e.target.value })} className={inputCls} /></Field>
            <Field label="Handle" hint="Without the @"><input value={item.handle} onChange={(e) => patch(item.id, { handle: e.target.value })} className={inputCls} /></Field>
            <Field label="Instagram URL"><input value={item.url} onChange={(e) => patch(item.id, { url: e.target.value })} className={inputCls} /></Field>
            <Field label="Bio" hint="One short line"><input value={item.bio ?? ""} onChange={(e) => patch(item.id, { bio: e.target.value })} className={inputCls} /></Field>
            <Field label="Followers" hint="Number only, e.g. 357000"><input type="number" value={item.followers} onChange={(e) => patch(item.id, { followers: Number(e.target.value) })} className={inputCls} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Following"><input type="number" value={item.following_count ?? 0} onChange={(e) => patch(item.id, { following_count: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="Posts"><input type="number" value={item.posts_count ?? 0} onChange={(e) => patch(item.id, { posts_count: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="Engagement %"><input type="number" step="0.1" value={item.engagement_rate ?? 0} onChange={(e) => patch(item.id, { engagement_rate: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="Avg Reel Views"><input type="number" value={item.avg_reel_views ?? 0} onChange={(e) => patch(item.id, { avg_reel_views: Number(e.target.value) })} className={inputCls} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-3 items-center">
              <Field label="Category"><input value={item.category ?? ""} onChange={(e) => patch(item.id, { category: e.target.value })} placeholder="Marketing Agency" className={inputCls} /></Field>
              <label className="flex items-center gap-2 text-xs text-white/70 pt-5 cursor-pointer">
                <input type="checkbox" checked={Boolean(item.is_verified)} onChange={(e) => patch(item.id, { is_verified: e.target.checked })} className="accent-[#f5c518]" />
                Verified badge
              </label>
            </div>
            <CardActions dirty={!!dirty[item.id]} onSave={() => save(item)} onDelete={() => remove(item.id)} onToggle={() => toggle(item)} active={item.is_active} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Stats
   ========================================================================= */
type Stat = { id: string; label: string; value: number; suffix: string; sort_order: number; is_active: boolean };

function StatsCMS() {
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<Stat>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("site_stats").select("*").order("sort_order");
    setRows((data ?? []) as Stat[]);
  }, [setRows]);
  useEffect(() => { load(); }, [load]);
  async function save(item: Stat) {
    const { error } = await supabase.from("site_stats").update({ label: item.label, value: item.value, suffix: item.suffix, sort_order: item.sort_order, is_active: item.is_active }).eq("id", item.id);
    if (error) return toast.error(error.message);
    toast.success("Saved"); clearDirty(item.id);
  }
  async function add() { await supabase.from("site_stats").insert({ label: "New Stat", value: 0, sort_order: rows.length + 1 }); load(); }
  async function remove(id: string) { if (!confirm("Delete?")) return; await supabase.from("site_stats").delete().eq("id", id); load(); }
  async function toggle(item: Stat) { const next = !item.is_active; await supabase.from("site_stats").update({ is_active: next }).eq("id", item.id); patch(item.id, { is_active: next } as Partial<Stat>); clearDirty(item.id); }

  return (
    <div>
      <SectionHeader title="Homepage Stats" subtitle="The big numbers your homepage counts up (followers, campaigns, brands, etc.)." onAdd={add} addLabel="Add Stat" />
      <div className="grid sm:grid-cols-2 gap-4">
        {rows.map(item => (
          <div key={item.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-display text-4xl">{item.value}<span className="text-primary">{item.suffix}</span></div>
              <VisibilityBadge active={item.is_active} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Number"><input type="number" value={item.value} onChange={(e) => patch(item.id, { value: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="Suffix" hint='e.g. "+" or "K"'><input value={item.suffix} onChange={(e) => patch(item.id, { suffix: e.target.value })} className={inputCls} /></Field>
            </div>
            <Field label="Label" hint="What does this number represent?"><input value={item.label} onChange={(e) => patch(item.id, { label: e.target.value })} className={inputCls} /></Field>
            <CardActions dirty={!!dirty[item.id]} onSave={() => save(item)} onDelete={() => remove(item.id)} onToggle={() => toggle(item)} active={item.is_active} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Services
   ========================================================================= */
type Pkg = { id: string; slug: string; title: string; category: string; description: string; duration_min: number; price_inr: number; is_active: boolean; sort_order: number };

function ServicesCMS() {
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<Pkg>([]);
  const load = useCallback(async () => { const { data } = await supabase.from("service_packages").select("*").order("sort_order"); setRows((data ?? []) as Pkg[]); }, [setRows]);
  useEffect(() => { load(); }, [load]);
  async function save(item: Pkg) {
    const { error } = await supabase.from("service_packages").update({ slug: item.slug, title: item.title, category: item.category, description: item.description, duration_min: item.duration_min, price_inr: item.price_inr, is_active: item.is_active, sort_order: item.sort_order }).eq("id", item.id);
    if (error) return toast.error(error.message); toast.success("Saved"); clearDirty(item.id);
  }
  async function add() { await supabase.from("service_packages").insert({ slug: "new-" + Date.now(), title: "New Service", category: "Digital", description: "", sort_order: rows.length + 1 }); load(); }
  async function remove(id: string) { if (!confirm("Delete?")) return; await supabase.from("service_packages").delete().eq("id", id); load(); }
  async function toggle(item: Pkg) { const next = !item.is_active; await supabase.from("service_packages").update({ is_active: next }).eq("id", item.id); patch(item.id, { is_active: next } as Partial<Pkg>); clearDirty(item.id); }

  return (
    <div>
      <SectionHeader title="Service Packages" subtitle="What you sell, how long it takes, and how much it costs." onAdd={add} addLabel="Add Service" />
      <div className="space-y-4">
        {rows.map(s => (
          <div key={s.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl uppercase truncate">{s.title}</h3>
              <VisibilityBadge active={s.is_active} />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <Field label="Title"><input value={s.title} onChange={(e) => patch(s.id, { title: e.target.value })} className={inputCls} /></Field>
              <Field label="Category"><select value={s.category} onChange={(e) => patch(s.id, { category: e.target.value })} className={inputCls}>{["Digital","Content","Traditional"].map(c => <option key={c} value={c}>{c}</option>)}</select></Field>
            </div>
            <Field label="Description"><textarea value={s.description ?? ""} onChange={(e) => patch(s.id, { description: e.target.value })} rows={3} className={inputCls} /></Field>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Field label="Duration" hint="minutes"><input type="number" value={s.duration_min} onChange={(e) => patch(s.id, { duration_min: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="Price" hint="₹ INR"><input type="number" value={s.price_inr} onChange={(e) => patch(s.id, { price_inr: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="URL slug" hint="url-friendly"><input value={s.slug} onChange={(e) => patch(s.id, { slug: e.target.value })} className={inputCls} /></Field>
            </div>
            <CardActions dirty={!!dirty[s.id]} onSave={() => save(s)} onDelete={() => remove(s.id)} onToggle={() => toggle(s)} active={s.is_active} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Testimonials
   ========================================================================= */
type Testimonial = { id: string; quote: string; author_name: string; author_role: string | null; avatar_url: string | null; sort_order: number; is_active: boolean };

function TestimonialsCMS() {
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<Testimonial>([]);
  const load = useCallback(async () => { const { data } = await supabase.from("testimonials").select("*").order("sort_order"); setRows((data ?? []) as Testimonial[]); }, [setRows]);
  useEffect(() => { load(); }, [load]);
  async function save(item: Testimonial) {
    const { error } = await supabase.from("testimonials").update({ quote: item.quote, author_name: item.author_name, author_role: item.author_role, avatar_url: item.avatar_url, sort_order: item.sort_order, is_active: item.is_active }).eq("id", item.id);
    if (error) return toast.error(error.message); toast.success("Saved"); clearDirty(item.id);
  }
  async function remove(id: string) { if (!confirm("Delete this review?")) return; await supabase.from("testimonials").delete().eq("id", id); load(); }
  async function toggle(item: Testimonial) { const next = !item.is_active; await supabase.from("testimonials").update({ is_active: next }).eq("id", item.id); patch(item.id, { is_active: next } as Partial<Testimonial>); clearDirty(item.id); }

  return (
    <div>
      <SectionHeader title="Client Reviews" subtitle="Submitted directly by real clients on the website. Use Show/Hide or Delete to moderate — admins cannot add reviews manually." />
      {rows.length === 0 && <EmptyState label="No client reviews yet" hint="Real reviews submitted on the homepage will appear here for moderation." />}
      <div className="grid md:grid-cols-2 gap-4">
        {rows.map(t => (
          <div key={t.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl uppercase truncate">{t.author_name}</h3>
              <VisibilityBadge active={t.is_active} />
            </div>
            <Field label="Client Photo"><ImageField value={t.avatar_url} onChange={(url) => patch(t.id, { avatar_url: url })} /></Field>
            <Field label="Quote"><textarea value={t.quote} onChange={(e) => patch(t.id, { quote: e.target.value })} rows={4} className={inputCls} /></Field>
            <Field label="Name"><input value={t.author_name} onChange={(e) => patch(t.id, { author_name: e.target.value })} className={inputCls} /></Field>
            <Field label="Role / Company"><input value={t.author_role ?? ""} onChange={(e) => patch(t.id, { author_role: e.target.value })} className={inputCls} placeholder="Founder, Trendify" /></Field>
            <CardActions dirty={!!dirty[t.id]} onSave={() => save(t)} onDelete={() => remove(t.id)} onToggle={() => toggle(t)} active={t.is_active} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Pricing plans
   ========================================================================= */
type Plan = {
  id: string; name: string; tagline: string | null; price_inr: number; period: string;
  features: string[]; cta_label: string; is_highlighted: boolean; is_active: boolean; sort_order: number;
};

function PricingCMS() {
  const { rows, setRows, patch, dirty, clearDirty } = useRowState<Plan>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("pricing_plans").select("*").order("sort_order");
    setRows((data ?? []) as Plan[]);
  }, [setRows]);
  useEffect(() => { load(); }, [load]);

  async function save(item: Plan) {
    const { error } = await supabase.from("pricing_plans").update({
      name: item.name, tagline: item.tagline, price_inr: item.price_inr, period: item.period,
      features: item.features, cta_label: item.cta_label, is_highlighted: item.is_highlighted,
      is_active: item.is_active, sort_order: item.sort_order,
    }).eq("id", item.id);
    if (error) return toast.error(error.message);
    toast.success("Saved"); clearDirty(item.id);
  }
  async function add() {
    const { error } = await supabase.from("pricing_plans").insert({ name: "New Plan", tagline: "", price_inr: 0, features: [], sort_order: rows.length + 1 });
    if (error) return toast.error(error.message); load();
  }
  async function remove(id: string) { if (!confirm("Delete this plan?")) return; await supabase.from("pricing_plans").delete().eq("id", id); load(); }
  async function toggle(item: Plan) { const next = !item.is_active; await supabase.from("pricing_plans").update({ is_active: next }).eq("id", item.id); patch(item.id, { is_active: next } as Partial<Plan>); clearDirty(item.id); }
  async function move(item: Plan, dir: -1 | 1) {
    const sorted = [...rows].sort((a, b) => a.sort_order - b.sort_order);
    const idx = sorted.findIndex(r => r.id === item.id);
    const target = sorted[idx + dir]; if (!target) return;
    await Promise.all([
      supabase.from("pricing_plans").update({ sort_order: target.sort_order }).eq("id", item.id),
      supabase.from("pricing_plans").update({ sort_order: item.sort_order }).eq("id", target.id),
    ]);
    load();
  }

  return (
    <div>
      <SectionHeader title="Pricing Plans" subtitle="Packages shown on the /pricing page. Toggle 'Most Popular' to highlight one plan." onAdd={add} addLabel="Add Plan" />
      {rows.length === 0 && <EmptyState label="No pricing plans yet" hint="Click 'Add Plan' to create your first package." />}
      <div className="space-y-4">
        {rows.map((p, i) => (
          <div key={p.id} className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3 className="font-display text-xl uppercase truncate">{p.name}</h3>
                {p.is_highlighted && <span className="text-[10px] uppercase tracking-widest bg-primary text-primary-foreground px-2 py-0.5 font-bold">Popular</span>}
              </div>
              <VisibilityBadge active={p.is_active} />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <Field label="Plan name"><input value={p.name} onChange={(e) => patch(p.id, { name: e.target.value })} className={inputCls} /></Field>
              <Field label="Tagline"><input value={p.tagline ?? ""} onChange={(e) => patch(p.id, { tagline: e.target.value })} className={inputCls} placeholder="For new brands finding their voice." /></Field>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Field label="Price" hint="₹ INR"><input type="number" value={p.price_inr} onChange={(e) => patch(p.id, { price_inr: Number(e.target.value) })} className={inputCls} /></Field>
              <Field label="Period" hint='e.g. "/month"'><input value={p.period} onChange={(e) => patch(p.id, { period: e.target.value })} className={inputCls} /></Field>
              <Field label="Button label"><input value={p.cta_label} onChange={(e) => patch(p.id, { cta_label: e.target.value })} className={inputCls} /></Field>
            </div>
            <Field label="Features" hint="One feature per line">
              <textarea value={p.features.join("\n")} onChange={(e) => patch(p.id, { features: e.target.value.split("\n").map(s => s.trim()).filter(Boolean) })} rows={6} className={inputCls} />
            </Field>
            <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/70">
              <input type="checkbox" checked={p.is_highlighted} onChange={(e) => patch(p.id, { is_highlighted: e.target.checked })} className="accent-primary" />
              Mark as "Most Popular"
            </label>
            <CardActions dirty={!!dirty[p.id]} onSave={() => save(p)} onDelete={() => remove(p.id)} onToggle={() => toggle(p)} active={p.is_active}
              onUp={i > 0 ? () => move(p, -1) : undefined} onDown={i < rows.length - 1 ? () => move(p, 1) : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Appointments (read-only viewer)
   ========================================================================= */
type Inquiry = { id: string; name: string; email: string; phone: string; company: string | null; service: string | null; budget: string | null; message: string; status: string; created_at: string };

function AppointmentsCMS() {
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | "contacted" | "closed">("all");
  const load = useCallback(async () => {
    const { data } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });
    setRows((data ?? []) as Inquiry[]);
  }, []);
  useEffect(() => { load(); }, [load]);
  const filtered = useMemo(() => rows
    .filter(r => statusFilter === "all" || r.status === statusFilter)
    .filter(r => (r.name + r.email + r.phone + (r.company ?? "") + (r.service ?? "") + r.message).toLowerCase().includes(q.toLowerCase())),
    [rows, q, statusFilter]);

  async function remove(id: string) { if (!confirm("Delete this inquiry?")) return; await supabase.from("inquiries").delete().eq("id", id); load(); }
  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from("inquiries").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Updated"); load();
  }

  const newCount = rows.filter(r => r.status === "new").length;

  return (
    <div>
      <SectionHeader title="Bookings & Inquiries" subtitle="Every contact form submission is saved here. Reply on WhatsApp, then mark as contacted." search={q} onSearch={setQ} count={rows.length} />
      <div className="flex flex-wrap gap-2 mb-5">
        {(["all", "new", "contacted", "closed"] as const).map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest border transition-colors ${
              statusFilter === s ? "bg-primary text-primary-foreground border-primary" : "border-white/15 text-white/70 hover:border-primary hover:text-primary"
            }`}>
            {s === "all" ? "All" : s}{s === "new" && newCount > 0 && ` (${newCount})`}
          </button>
        ))}
      </div>
      {rows.length === 0 && <EmptyState label="No inquiries yet" hint="Submissions from your Contact form will appear here automatically." />}
      <div className="space-y-3">
        {filtered.map(a => (
          <div key={a.id} className="border border-white/10 rounded bg-white/[0.02] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="font-bold">{a.name}</div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full ${
                    a.status === "new" ? "bg-primary/20 text-primary" :
                    a.status === "contacted" ? "bg-blue-500/20 text-blue-300" :
                    "bg-white/10 text-white/50"
                  }`}>{a.status}</span>
                </div>
                <div className="text-xs text-white/50 mt-0.5">{new Date(a.created_at).toLocaleString()}</div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/70">
                  <a href={`mailto:${a.email}`} className="hover:text-primary">✉ {a.email}</a>
                  <a href={`https://wa.me/${a.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="hover:text-primary">📱 {a.phone}</a>
                  {a.company && <span>🏢 {a.company}</span>}
                  {a.service && <span>🎯 {a.service}</span>}
                  {a.budget && <span>💰 {a.budget}</span>}
                </div>
                <p className="mt-3 text-sm text-white/80 whitespace-pre-wrap">{a.message}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {a.status !== "contacted" && <button onClick={() => setStatus(a.id, "contacted")} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 border border-white/15 hover:border-primary hover:text-primary">Mark contacted</button>}
                  {a.status !== "closed" && <button onClick={() => setStatus(a.id, "closed")} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 border border-white/15 hover:border-primary hover:text-primary">Close</button>}
                  {a.status !== "new" && <button onClick={() => setStatus(a.id, "new")} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 border border-white/15 hover:border-primary hover:text-primary">Reopen</button>}
                </div>
              </div>
              <button onClick={() => remove(a.id)} className="text-white/30 hover:text-red-400"><Trash2 className="size-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   Admin users
   ========================================================================= */
type Role = { id: string; user_id: string; role: string; created_at: string };

function AdminsCMS() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [newUserId, setNewUserId] = useState("");
  const load = useCallback(async () => { const { data } = await supabase.from("user_roles").select("*"); setRoles((data ?? []) as Role[]); }, []);
  useEffect(() => { load(); }, [load]);
  async function promote() {
    if (!newUserId.trim()) return;
    const { error } = await supabase.from("user_roles").insert({ user_id: newUserId.trim(), role: "admin" });
    if (error) return toast.error(error.message);
    toast.success("Admin added"); setNewUserId(""); load();
  }
  async function revoke(id: string) { if (!confirm("Revoke admin access?")) return; await supabase.from("user_roles").delete().eq("id", id); load(); }

  return (
    <div>
      <SectionHeader title="Admin Access" subtitle="Who can log in and manage this website." />
      <div className="border border-white/10 rounded bg-white/[0.02] p-5 space-y-3 mb-6">
        <h3 className="font-bold uppercase text-xs tracking-widest text-primary">Grant admin access</h3>
        <p className="text-xs text-white/60">1. Ask the new team member to sign up at <code className="text-primary">/auth</code>.  2. Get their User ID (find it in your Supabase Users table or ask them).  3. Paste it below.</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input placeholder="User ID (UUID)" value={newUserId} onChange={(e) => setNewUserId(e.target.value)} className={inputCls} />
          <button onClick={promote} className="px-5 py-2.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest whitespace-nowrap">Make Admin</button>
        </div>
      </div>
      <div>
        <h3 className="font-bold uppercase text-xs tracking-widest mb-3 text-white/60">Current admins</h3>
        <div className="space-y-2">
          {roles.filter(r => r.role === "admin").map(r => (
            <div key={r.id} className="flex justify-between items-center border border-white/10 rounded p-3 bg-white/[0.02] text-sm gap-3">
              <code className="text-xs text-white/70 truncate">{r.user_id}</code>
              <button onClick={() => revoke(r.id)} className="text-red-400 text-xs font-bold uppercase tracking-widest hover:underline shrink-0">Revoke</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Shared bits
   ========================================================================= */
function EmptyState({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="border border-dashed border-white/15 rounded p-10 text-center">
      <div className="font-display text-2xl uppercase text-white/70">{label}</div>
      <p className="text-sm text-white/40 mt-2">{hint}</p>
    </div>
  );
}