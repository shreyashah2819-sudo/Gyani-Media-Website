import { useEffect, useState } from "react";
import { Star, MessageSquarePlus, X, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-env";

export interface ReviewItem {
  id: string;
  quote: string;
  author_name: string;
  author_role: string | null;
  rating?: number;
  created_at?: string;
}

const LOCAL_REVIEWS_KEY = "gyani_media_real_reviews_v1";

function loadLocalReviews(): ReviewItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalReviews(reviews: ReviewItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const local = loadLocalReviews();
      if (!isSupabaseConfigured()) {
        if (!cancelled) {
          setReviews(local);
          setLoading(false);
        }
        return;
      }

      const { data } = await supabase
        .from("testimonials")
        .select("id,quote,author_name,author_role,created_at")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (!cancelled) {
        const dbRows = (data ?? []) as ReviewItem[];
        setReviews([...dbRows, ...local.filter((l) => !dbRows.some((d) => d.id === l.id))]);
        setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanRole = role.trim();
    const cleanQuote = quote.trim();

    if (cleanName.length < 2) {
      toast.error("Please enter your name.");
      return;
    }
    if (cleanQuote.length < 8) {
      toast.error("Please write a short review (at least 8 characters).");
      return;
    }

    setSubmitting(true);
    const createdAt = new Date().toISOString();
    const roleWithStars = cleanRole
      ? `${cleanRole} · ${"★".repeat(rating)}${"☆".repeat(5 - rating)}`
      : `${"★".repeat(rating)}${"☆".repeat(5 - rating)}`;

    const newReview: ReviewItem = {
      id: `review-${Date.now()}`,
      author_name: cleanName,
      author_role: cleanRole || null,
      quote: cleanQuote,
      rating,
      created_at: createdAt,
    };

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from("testimonials")
        .insert({
          author_name: cleanName,
          author_role: roleWithStars,
          quote: cleanQuote,
          is_active: true,
          sort_order: 0,
        })
        .select("id,quote,author_name,author_role,created_at")
        .maybeSingle();

      if (error) {
        // Fallback to local save if DB insert policy isn't applied yet
        const nextLocal = [newReview, ...loadLocalReviews()];
        saveLocalReviews(nextLocal);
        setReviews((prev) => [newReview, ...prev]);
        toast.success("Thank you! Your review has been posted.");
      } else {
        const saved = (data as ReviewItem) || newReview;
        setReviews((prev) => [saved, ...prev]);
        toast.success("Thank you! Your review is now live.");
      }
    } else {
      const nextLocal = [newReview, ...loadLocalReviews()];
      saveLocalReviews(nextLocal);
      setReviews((prev) => [newReview, ...prev]);
      toast.success("Thank you! Your review has been posted.");
    }

    setName("");
    setRole("");
    setQuote("");
    setRating(5);
    setSubmitting(false);
    setOpen(false);
  }

  return (
    <section id="reviews" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-xs">
              Real Client Reviews
            </span>
            <h2 className="font-display text-5xl md:text-6xl uppercase mt-3 leading-none">
              Word on the street.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 px-7 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors self-start md:self-end min-h-11"
          >
            <MessageSquarePlus className="size-4" /> Write a Review
          </button>
        </div>

        {loading && (
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-52 border border-white/10 bg-white/[0.02] animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && reviews.length === 0 && (
          <div className="border border-dashed border-white/20 bg-white/[0.02] p-12 md:p-16 text-center">
            <div className="flex justify-center gap-1 text-primary mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="size-5 fill-current" />
              ))}
            </div>
            <h3 className="font-display text-3xl uppercase">No reviews yet</h3>
            <p className="text-sm text-white/60 mt-2 max-w-md mx-auto">
              Worked with Gyani Media? Be the first real client to share your honest
              experience.
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-6 inline-flex items-center gap-2 px-7 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors"
            >
              <MessageSquarePlus className="size-4" /> Leave the First Review
            </button>
          </div>
        )}

        {!loading && reviews.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((t) => (
              <figure
                key={t.id}
                className="border border-white/10 p-8 bg-white/[0.02] hover:border-primary/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  {typeof t.rating === "number" && (
                    <div className="flex gap-0.5 text-primary mb-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`size-4 ${
                            s <= (t.rating ?? 5) ? "fill-current" : "opacity-25"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                  <blockquote className="text-base md:text-lg leading-relaxed text-white/85">
                    "{t.quote}"
                  </blockquote>
                </div>
                <figcaption className="mt-8 pt-6 border-t border-white/10">
                  <div className="font-bold">{t.author_name}</div>
                  {t.author_role && (
                    <div className="text-xs uppercase tracking-widest text-white/40 mt-1">
                      {t.author_role}
                    </div>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Write a Review Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Write a Review"
        >
          <div
            className="w-full max-w-lg bg-neutral-950 border border-white/15 p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  Share Your Experience
                </div>
                <h3 className="font-display text-3xl uppercase mt-1">
                  Write a Review
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close review form"
                className="size-9 border border-white/15 grid place-items-center text-white/60 hover:text-white hover:border-primary"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-white/55 font-bold mb-2">
                  Your Rating
                </span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      aria-label={`Rate ${s} out of 5`}
                      className="p-1.5 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`size-7 ${
                          s <= rating
                            ? "text-primary fill-current"
                            : "text-white/25"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-widest text-white/55 font-bold mb-1.5">
                    Your Name *
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    maxLength={80}
                    placeholder="e.g. Rohan Patel"
                    className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-widest text-white/55 font-bold mb-1.5">
                    Business / Role (Optional)
                  </span>
                  <input
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    maxLength={80}
                    placeholder="e.g. Founder, Cafe Bliss"
                    className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-[10px] uppercase tracking-widest text-white/55 font-bold mb-1.5">
                  Your Review *
                </span>
                <textarea
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  required
                  rows={4}
                  maxLength={500}
                  placeholder="Tell others how your experience was with Gyani Media..."
                  className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-5 py-2.5 border border-white/15 text-xs font-bold uppercase tracking-widest hover:border-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-60"
                >
                  <Send className="size-3.5" />
                  {submitting ? "Posting…" : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
