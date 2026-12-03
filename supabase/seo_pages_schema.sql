-- Production Schema for Programmatic Multi-Country SEO Engine (1,210 -> 500,000+ pages)
-- Run inside Supabase SQL Editor or PostgreSQL before seeding

CREATE TABLE IF NOT EXISTS public.seo_pages (
  id BIGSERIAL PRIMARY KEY,
  country TEXT NOT NULL CHECK (country IN ('us', 'uk', 'ae', 'ca', 'au')),
  slug TEXT NOT NULL,
  matrix TEXT NOT NULL CHECK (matrix IN ('flagship', 'compliance-industry', 'migration-rescue', 'cost-pricing', 'city-hub')),
  priority_rank INTEGER NOT NULL DEFAULT 1000,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  badge TEXT NOT NULL,
  meta_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  h1 TEXT NOT NULL,
  answer_first TEXT NOT NULL,
  price_range_local TEXT NOT NULL,
  min_numeric_price INTEGER NOT NULL,
  max_numeric_price INTEGER NOT NULL,
  timeline TEXT NOT NULL,
  local_compliance_laws JSONB NOT NULL DEFAULT '[]'::jsonb,
  pricing_rows JSONB NOT NULL DEFAULT '[]'::jsonb,
  pain_points JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  case_blueprint JSONB NOT NULL DEFAULT '{}'::jsonb,
  related_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT seo_pages_country_slug_unique UNIQUE (country, slug)
);

-- Fast lookups for On-Demand ISR + cross-country hreflang slug matching
CREATE INDEX IF NOT EXISTS idx_seo_pages_lookup ON public.seo_pages (country, slug) WHERE is_published = TRUE;
CREATE INDEX IF NOT EXISTS idx_seo_pages_hreflang_slug ON public.seo_pages (slug, country) WHERE is_published = TRUE;
CREATE INDEX IF NOT EXISTS idx_seo_pages_build_top ON public.seo_pages (country, priority_rank ASC) WHERE is_published = TRUE;

-- Enable RLS cleanly (public read-only for published pages; service role writes)
ALTER TABLE public.seo_pages ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'seo_pages' AND policyname = 'Allow public read published seo_pages'
  ) THEN
    CREATE POLICY "Allow public read published seo_pages" ON public.seo_pages
      FOR SELECT USING (is_published = TRUE);
  END IF;
END $$;
