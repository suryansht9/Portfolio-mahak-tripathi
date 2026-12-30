-- ============================================================================
-- MAHAK TRIPATHI PORTFOLIO — SUPABASE SCHEMA, RLS POLICIES & STORAGE SETUP
-- Run this script once in your Supabase SQL Editor.
-- ============================================================================

-- 1. Authorized administrators table
--    Add Mahak's Supabase Auth user email/UUID here so ONLY she can edit.
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Admins can only check their own membership row
CREATE POLICY "Admins can view own record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- Helper function for RLS policies (scoped to authenticated role only)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY INVOKER
STABLE
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = (select auth.uid())
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- 2. Site Profile table (holds 'published' and 'draft' snapshots)
CREATE TABLE IF NOT EXISTS public.site_profile (
  id TEXT PRIMARY KEY CHECK (id IN ('published', 'draft')),
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id)
);

ALTER TABLE public.site_profile ENABLE ROW LEVEL SECURITY;

-- Visitors (anon) can ONLY read the published profile
CREATE POLICY "Anon can read published profile"
  ON public.site_profile
  FOR SELECT
  TO anon
  USING (id = 'published');

-- Signed-in users can read published, and authorized admins can also read draft
CREATE POLICY "Authenticated can read published or admin draft"
  ON public.site_profile
  FOR SELECT
  TO authenticated
  USING (id = 'published' OR (id = 'draft' AND public.is_admin()));

CREATE INDEX IF NOT EXISTS idx_site_profile_updated_by
  ON public.site_profile (updated_by);

-- Only authorized admins can insert/update/delete profile rows
CREATE POLICY "Admins can insert profile"
  ON public.site_profile
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update profile"
  ON public.site_profile
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete profile"
  ON public.site_profile
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 3. Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_profile_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Explicit Data API grants (RLS still enforces row-level authorization)
GRANT SELECT ON public.site_profile TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_profile TO authenticated;
GRANT SELECT ON public.admin_users TO authenticated;

DROP TRIGGER IF EXISTS set_profile_updated_at ON public.site_profile;
CREATE TRIGGER set_profile_updated_at
  BEFORE UPDATE ON public.site_profile
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_profile_updated_at();

-- 4. Storage bucket for profile photographs
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'profile-media',
  'profile-media',
  true,
  5242880, -- 5 MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Public read access for uploaded profile photos
CREATE POLICY "Public can view profile media"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'profile-media');

-- Admin-only upload/update/delete access
CREATE POLICY "Admins can upload profile media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'profile-media' AND public.is_admin());

CREATE POLICY "Admins can update profile media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'profile-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'profile-media' AND public.is_admin());

CREATE POLICY "Admins can delete profile media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'profile-media' AND public.is_admin());

-- 5. Seed initial published & draft profile rows
INSERT INTO public.site_profile (id, data)
VALUES (
  'published',
  '{
    "fullName": "Mahak Tripathi",
    "brandLabel": "MAHAK TRIPATHI",
    "initials": "MT",
    "designation": "HR Generalist",
    "professionalHeadline": "HR Generalist | HR Operations & Talent Acquisition",
    "currentCompany": "Javi Systems India Pvt. Ltd.",
    "currentLocation": "India",
    "email": "tripathimahak5@gmail.com",
    "phoneDisplay": "+91 83030 20725",
    "phoneHref": "+918303020725",
    "linkedinUrl": "https://linkedin.com/in/mahak-tripathi-aqmba-648220313",
    "socialLinks": [],
    "profilePhotoUrl": "",
    "profilePhotoPath": "",
    "profilePhotoPosition": { "x": 50, "y": 25 },
    "professionalSummary": "MBA-qualified Human Resources professional with hands-on experience in HR Generalist Operations, Talent Acquisition and Employee Lifecycle Management.",
    "aboutSubheading": "People-focused. Process-driven. Growth-oriented.",
    "aboutDescription": "I am Mahak Tripathi, an MBA-qualified Human Resources professional with practical experience across HR Generalist Operations, Talent Acquisition and employee lifecycle management.\n\nMy professional experience has allowed me to work across multiple HR functions, including employee onboarding, recruitment, payroll coordination, HR documentation, employee relations, statutory compliance support and HR administration.\n\nI have developed practical exposure to HR systems such as Keka, Zoho, greytHR and Oracle HRMS, along with recruitment platforms and employee management processes.\n\nI enjoy working at the intersection of people and processes, contributing to organized HR operations, positive employee experiences and efficient workplace administration.",
    "careerObjective": "My professional objective is to continue developing as a versatile HR professional while contributing meaningfully to organizational growth and employee well-being.",
    "professionalIntroduction": "Hello, I''m Mahak Tripathi — an MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. I believe effective human resource management is built on strong people relationships, structured processes and continuous organizational development.",
    "expertiseTags": [
      "HR Generalist Operations",
      "Talent Acquisition",
      "Employee Lifecycle Management",
      "Onboarding & Offboarding",
      "Payroll Coordination",
      "HR Administration",
      "Statutory Compliance Support",
      "Employee Relations"
    ],
    "careerInterests": [
      "HR Operations",
      "Talent Acquisition",
      "Employee Experience",
      "Organizational Development"
    ],
    "employmentStatus": "Currently Employed — HR Generalist",
    "availableForOpportunities": false,
    "availabilityText": "Open to Exploring HR Opportunities",
    "hero": {
      "tagline": "HR PROFESSIONAL  |  MBA",
      "headline": "Building Better Workplaces Through People, Processes & Purpose.",
      "introParagraph": "Hello, I''m Mahak Tripathi — an MBA-qualified HR professional with hands-on experience in HR Operations, Talent Acquisition and Employee Lifecycle Management. I believe effective human resource management is built on strong people relationships, structured processes and continuous organizational development.",
      "primaryButtonText": "Explore My Experience",
      "secondaryButtonText": "Let''s Connect",
      "showHeroPhoto": true,
      "heroPhotoUrl": "",
      "heroPhotoPath": "",
      "heroPhotoPosition": { "x": 50, "y": 25 }
    },
    "footerRole": "Mahak Tripathi | Human Resources Professional",
    "footerTagline": "People. Processes. Possibilities."
  }'::jsonb
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.site_profile (id, data)
SELECT 'draft', data FROM public.site_profile WHERE id = 'published'
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- AFTER CREATING MAHAK'S ACCOUNT IN SUPABASE AUTH -> USERS:
-- Run this line with her actual user UUID and email:
--
-- INSERT INTO public.admin_users (user_id, email)
-- VALUES ('<paste-auth-user-uuid>', 'tripathimahak5@gmail.com');
-- ============================================================================
