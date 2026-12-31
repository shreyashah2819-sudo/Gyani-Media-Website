-- Allow real website visitors to submit reviews into public.testimonials.
-- Admins retain full moderation rights (show/hide/delete), not creating fake reviews.
DROP POLICY IF EXISTS "Public can submit reviews" ON public.testimonials;
CREATE POLICY "Public can submit reviews"
  ON public.testimonials
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
