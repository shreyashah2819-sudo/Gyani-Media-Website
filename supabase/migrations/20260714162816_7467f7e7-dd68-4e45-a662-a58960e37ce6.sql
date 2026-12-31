
-- Pricing plans
CREATE TABLE public.pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  tagline text,
  price_inr integer NOT NULL DEFAULT 0,
  period text NOT NULL DEFAULT '/month',
  features text[] NOT NULL DEFAULT '{}',
  cta_label text NOT NULL DEFAULT 'Book a call',
  is_highlighted boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.pricing_plans TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pricing_plans TO authenticated;
GRANT ALL ON public.pricing_plans TO service_role;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public reads active pricing" ON public.pricing_plans FOR SELECT TO anon, authenticated USING (is_active = true OR has_role(auth.uid(), 'admin'));
CREATE POLICY "admins manage pricing" ON public.pricing_plans FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));
CREATE TRIGGER pricing_plans_updated_at BEFORE UPDATE ON public.pricing_plans FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Inquiries (contact form submissions)
CREATE TABLE public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company text,
  service text,
  budget text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.inquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inquiries TO authenticated;
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone submits an inquiry" ON public.inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admins read inquiries" ON public.inquiries FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'));
CREATE POLICY "admins update inquiries" ON public.inquiries FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));
CREATE POLICY "admins delete inquiries" ON public.inquiries FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'));
CREATE TRIGGER inquiries_updated_at BEFORE UPDATE ON public.inquiries FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seed pricing plans
INSERT INTO public.pricing_plans (name, tagline, price_inr, period, features, cta_label, is_highlighted, sort_order) VALUES
('Starter', 'For new brands finding their voice.', 25000, '/month',
  ARRAY['8 social media posts', '2 reels per month', '1 ad campaign (Meta)', 'Basic analytics report', 'WhatsApp support'],
  'Start Small', false, 1),
('Growth', 'Our most popular package.', 55000, '/month',
  ARRAY['16 posts + 6 reels','Full Meta + Google Ads management','Monthly product/reel shoot','Content strategy calls','Weekly performance reports','Priority WhatsApp support'],
  'Scale Faster', true, 2),
('Scale', 'Full-stack marketing partner.', 120000, '/month',
  ARRAY['Unlimited content calendar','Meta + Google + YouTube Ads','Dedicated shoot days','Hoardings & outdoor add-ons','Dedicated account manager','24/7 priority support'],
  'Go Big', false, 3);
