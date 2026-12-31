
-- Testimonials
CREATE TABLE public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_role TEXT,
  avatar_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.testimonials TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read active testimonials" ON public.testimonials FOR SELECT USING (is_active = true OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage testimonials" ON public.testimonials FOR ALL USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER t_testimonials_updated BEFORE UPDATE ON public.testimonials FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Team members
CREATE TABLE public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  photo_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.team_members TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.team_members TO authenticated;
GRANT ALL ON public.team_members TO service_role;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read active team" ON public.team_members FOR SELECT USING (is_active = true OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage team" ON public.team_members FOR ALL USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER t_team_updated BEFORE UPDATE ON public.team_members FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seed a few default site_content keys if missing (contact info, hero, tagline)
INSERT INTO public.site_content (key, label, value, content_type, sort_order) VALUES
  ('contact:phone', 'Contact — Phone / WhatsApp', '+91 91065 72458', 'text', 1),
  ('contact:whatsapp_url', 'Contact — WhatsApp Link', 'https://wa.me/919106572458', 'text', 2),
  ('contact:email', 'Contact — Email', 'hello@gyanimedia.in', 'text', 3),
  ('contact:address', 'Contact — Office Address', 'Sun Gravitas, Shyamal Cross Road, Ahmedabad, Gujarat, India', 'textarea', 4),
  ('home:hero_eyebrow', 'Home — Hero Eyebrow', 'Ahmedabad based media house', 'text', 10),
  ('home:hero_title', 'Home — Hero Title', 'Brands That Own The Feed.', 'text', 11),
  ('home:hero_sub', 'Home — Hero Subtitle', 'Digital, cinematic content & city-wide advertising — engineered to make Ahmedabad talk.', 'textarea', 12),
  ('footer:tagline', 'Footer — Tagline', 'Ahmedabad''s powerhouse for digital dominance, cinematic content, and city-wide outdoor advertising.', 'textarea', 20)
ON CONFLICT (key) DO NOTHING;
