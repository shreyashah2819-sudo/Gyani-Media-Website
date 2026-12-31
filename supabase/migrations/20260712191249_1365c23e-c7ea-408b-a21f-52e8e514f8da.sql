
-- Instagram profiles
CREATE TABLE public.instagram_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  handle text NOT NULL,
  display_name text NOT NULL,
  url text NOT NULL,
  avatar_url text,
  bio text,
  followers integer NOT NULL DEFAULT 0,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.instagram_profiles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.instagram_profiles TO authenticated;
GRANT ALL ON public.instagram_profiles TO service_role;
ALTER TABLE public.instagram_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public reads active ig" ON public.instagram_profiles FOR SELECT USING (is_active = true);
CREATE POLICY "admins read all ig" ON public.instagram_profiles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins write ig" ON public.instagram_profiles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_ig_updated BEFORE UPDATE ON public.instagram_profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Portfolio items
CREATE TABLE public.portfolio_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  description text,
  image_url text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.portfolio_items TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.portfolio_items TO authenticated;
GRANT ALL ON public.portfolio_items TO service_role;
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public reads active portfolio" ON public.portfolio_items FOR SELECT USING (is_active = true);
CREATE POLICY "admins read all portfolio" ON public.portfolio_items FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins write portfolio" ON public.portfolio_items FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_portfolio_updated BEFORE UPDATE ON public.portfolio_items FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Site content (any editable text on the site, keyed by "page:key")
CREATE TABLE public.site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  label text NOT NULL,
  value text NOT NULL DEFAULT '',
  content_type text NOT NULL DEFAULT 'text',
  sort_order integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_content TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public reads content" ON public.site_content FOR SELECT USING (true);
CREATE POLICY "admins write content" ON public.site_content FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_content_updated BEFORE UPDATE ON public.site_content FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Site stats (homepage animated counters)
CREATE TABLE public.site_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  value integer NOT NULL DEFAULT 0,
  suffix text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_stats TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_stats TO authenticated;
GRANT ALL ON public.site_stats TO service_role;
ALTER TABLE public.site_stats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public reads stats" ON public.site_stats FOR SELECT USING (is_active = true);
CREATE POLICY "admins read all stats" ON public.site_stats FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins write stats" ON public.site_stats FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_stats_updated BEFORE UPDATE ON public.site_stats FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Auto-promote first signup to admin
CREATE OR REPLACE FUNCTION public.bootstrap_first_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_bootstrap_admin
AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.bootstrap_first_admin();

-- Allow admins to manage roles (promote/demote others)
CREATE POLICY "admins manage roles" ON public.user_roles FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed Instagram profiles
INSERT INTO public.instagram_profiles (handle, display_name, url, followers, sort_order) VALUES
  ('amadvad.media', 'Amadvad Media', 'https://instagram.com/amadvad.media', 0, 1),
  ('gyani.media_', 'Gyani Media', 'https://instagram.com/gyani.media_', 0, 2),
  ('gyani.instant', 'Gyani Instant', 'https://instagram.com/gyani.instant', 0, 3);

-- Seed site stats
INSERT INTO public.site_stats (label, value, suffix, sort_order) VALUES
  ('Campaigns Delivered', 250, '+', 1),
  ('Happy Clients', 120, '+', 2),
  ('Years of Craft', 8, '', 3),
  ('Cities Reached', 15, '+', 4);

-- Seed editable content keys
INSERT INTO public.site_content (key, label, value, content_type, sort_order) VALUES
  ('home:hero_eyebrow', 'Home — Hero Eyebrow', 'Ahmedabad-based media agency', 'text', 1),
  ('home:hero_title', 'Home — Hero Title', 'Bold Stories. Bigger Reach.', 'text', 2),
  ('home:hero_subtitle', 'Home — Hero Subtitle', 'Digital, content and traditional media that moves your brand forward.', 'textarea', 3),
  ('home:cta_primary', 'Home — Primary CTA', 'Book a Discovery Call', 'text', 4),
  ('about:title', 'About — Title', 'About Gyani Media', 'text', 10),
  ('about:body', 'About — Body', 'We are a full-service media agency crafting campaigns that cut through the noise.', 'textarea', 11),
  ('contact:address', 'Contact — Address', 'Ahmedabad, Gujarat, India', 'text', 20),
  ('contact:phone', 'Contact — Phone / WhatsApp', '+91 91065 72458', 'text', 21),
  ('contact:email', 'Contact — Email', 'hello@gyanimedia.in', 'text', 22),
  ('footer:tagline', 'Footer — Tagline', 'Media that moves.', 'text', 30);
