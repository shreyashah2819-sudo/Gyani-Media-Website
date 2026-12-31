
CREATE TABLE public.arsenal_pillars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  accent TEXT NOT NULL DEFAULT 'primary',
  items TEXT[] NOT NULL DEFAULT '{}',
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.arsenal_pillars TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.arsenal_pillars TO authenticated;
GRANT ALL ON public.arsenal_pillars TO service_role;

ALTER TABLE public.arsenal_pillars ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active pillars" ON public.arsenal_pillars
  FOR SELECT USING (is_active = true OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage pillars" ON public.arsenal_pillars
  FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_arsenal_pillars_updated_at BEFORE UPDATE ON public.arsenal_pillars
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.arsenal_pillars (slug, title, tagline, accent, items, sort_order) VALUES
('digital-marketing','Digital Marketing','Performance-first growth engines.','brand-blue',
 ARRAY['Social Media Marketing','Instagram Marketing','Meta Ads','Google Ads','Performance Marketing','Lead Generation','SEO & Local SEO','Influencer Marketing'],10),
('content-studio','Content Studio','Reels, product films, and campaign-ready stories.','primary',
 ARRAY['Professional Reel Shoots','Product Shoots','Commercial Shoots','Video Editing','Script Writing','Voice-over Services','Content Strategy','Photography'],20),
('traditional-media','Traditional Media','Own the streets of Ahmedabad — and beyond.','brand-orange',
 ARRAY['Hoardings','Rickshaw Advertising','Newspaper Ads','Radio Spots','Outdoor Advertising','Print Campaigns'],30),
('movie-promotion','Movie Promotion','Teasers, songs, and 360° film launches.','primary',
 ARRAY['Teaser & Trailer Cuts','Song Promotion','First-Look Posters','Celebrity Interviews','Press & PR Buzz','Social Media Blitz','Premiere Coverage','Regional Screening Campaigns'],40),
('event-branding','Events & Activations','On-ground branding that turns crowds into customers.','brand-blue',
 ARRAY['Concert & Event Branding','Product Launches','Mall Activations','Sponsorship Design','Stage & Set Design'],50),
('influencer-pr','Influencer & PR','Creators, columnists, and coverage that lands.','brand-orange',
 ARRAY['Creator Campaigns','Barter Collaborations','Media Buying','Press Releases','Podcast Placements'],60);
