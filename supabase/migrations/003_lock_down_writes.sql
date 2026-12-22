-- =====================================================================
-- 003: Lock down writes to the blog
-- ---------------------------------------------------------------------
-- schema.sql originally allowed ANYONE (no login) to insert, update and
-- delete blog posts, because the policies used `WITH CHECK (true)` /
-- `USING (true)`. The anon key ships in the website's JavaScript, so any
-- visitor could edit or delete posts, or inject spam and links.
--
-- After this migration:
--   * everyone can still READ posts and media (the public site needs it)
--   * only your admin account can create, edit, delete or upload
--
-- HOW TO RUN
--   1. Find & replace every YOUR_ADMIN_EMAIL below with the email you use
--      to log in at /admin/login.
--   2. Supabase dashboard → SQL Editor → paste this file → Run.
--   3. Supabase dashboard → Authentication → Sign In / Providers →
--      turn OFF "Allow new users to sign up", so nobody else can create
--      an account.
-- =====================================================================

-- ---------- Blog table ----------
DROP POLICY IF EXISTS "Allow public insert" ON public.blogs;
DROP POLICY IF EXISTS "Allow public update" ON public.blogs;
DROP POLICY IF EXISTS "Allow public delete" ON public.blogs;
DROP POLICY IF EXISTS "Admin can insert" ON public.blogs;
DROP POLICY IF EXISTS "Admin can update" ON public.blogs;
DROP POLICY IF EXISTS "Admin can delete" ON public.blogs;

CREATE POLICY "Admin can insert" ON public.blogs
  FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

CREATE POLICY "Admin can update" ON public.blogs
  FOR UPDATE TO authenticated
  USING ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL')
  WITH CHECK ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

CREATE POLICY "Admin can delete" ON public.blogs
  FOR DELETE TO authenticated
  USING ((auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

-- Public read stays as it was ("Allow public read access").

-- ---------- Media bucket (blog-media) ----------
-- Read stays public so images and videos load on the site.
-- Uploads, overwrites and deletes are admin-only.
DROP POLICY IF EXISTS "blog-media admin insert" ON storage.objects;
DROP POLICY IF EXISTS "blog-media admin update" ON storage.objects;
DROP POLICY IF EXISTS "blog-media admin delete" ON storage.objects;

CREATE POLICY "blog-media admin insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'blog-media' AND (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

CREATE POLICY "blog-media admin update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'blog-media' AND (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

CREATE POLICY "blog-media admin delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'blog-media' AND (auth.jwt() ->> 'email') = 'YOUR_ADMIN_EMAIL');

-- NOTE: if you created other upload policies for blog-media in the
-- dashboard (e.g. "Allow public uploads"), delete them under
-- Storage → Policies, or they will keep uploads open.
