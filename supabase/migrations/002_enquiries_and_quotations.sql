-- 002_enquiries_and_quotations.sql
-- Additive migration: Synchronizes public.enquiries, public.enquiry_services,
-- public.quotations, and public.quotation_items for web enquiry submission and admin CRM workflows.
-- Completely preserves all existing 66 tables, RLS policies, and roles.

-- 1. Enquiries Table
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enquiry_id TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    whatsapp TEXT,
    event_type TEXT NOT NULL,
    event_date DATE,
    location TEXT,
    guest_count INT,
    budget_type TEXT CHECK (budget_type IN ('exact', 'approximate', 'range', 'flexible', 'unknown')),
    budget_amount NUMERIC,
    budget_min NUMERIC,
    budget_max NUMERIC,
    selected_services TEXT[],
    requirements TEXT,
    source TEXT DEFAULT 'website',
    enquiry_type TEXT DEFAULT 'celebration', -- supports 'celebration' and 'foundation'
    lead_status TEXT NOT NULL DEFAULT 'new' CHECK (lead_status IN ('new', 'contacted', 'requirement_confirmed', 'quote_preparing', 'quote_sent', 'negotiation', 'advance_paid', 'confirmed', 'event_completed', 'closed', 'cancelled')),
    assigned_staff UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    follow_up_date DATE,
    notes TEXT,
    quote_amount NUMERIC,
    payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'partial', 'paid', 'refunded')),
    blueprint_data JSONB,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Enquiry Services Junction
CREATE TABLE IF NOT EXISTS public.enquiry_services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE CASCADE,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    notes TEXT
);

-- 3. Quotations Table
CREATE TABLE IF NOT EXISTS public.quotations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quotation_number TEXT UNIQUE NOT NULL,
    enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT,
    customer_phone TEXT,
    event_type TEXT,
    event_date DATE,
    event_location TEXT,
    subtotal NUMERIC NOT NULL DEFAULT 0,
    discount_percent NUMERIC DEFAULT 0,
    discount_amount NUMERIC DEFAULT 0,
    tax_percent NUMERIC DEFAULT 0,
    tax_amount NUMERIC DEFAULT 0,
    total NUMERIC NOT NULL DEFAULT 0,
    advance_amount NUMERIC DEFAULT 0,
    balance_amount NUMERIC DEFAULT 0,
    terms TEXT,
    validity_date DATE,
    notes TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'accepted', 'rejected', 'expired')),
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Quotation Items Table
CREATE TABLE IF NOT EXISTS public.quotation_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quotation_id UUID REFERENCES public.quotations(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    description TEXT,
    quantity INT DEFAULT 1,
    unit_price NUMERIC NOT NULL,
    total_price NUMERIC NOT NULL,
    display_order INT DEFAULT 0
);

-- Additive columns to events table if not already present
ALTER TABLE public.events ADD COLUMN IF NOT EXISTS customer_name TEXT;
ALTER TABLE public.events ADD COLUMN IF NOT EXISTS customer_phone TEXT;
ALTER TABLE public.events ADD COLUMN IF NOT EXISTS event_date DATE;

-- Enable RLS on newly created tables
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;

-- Retained for compatibility with the policies in this migration. The next
-- migration replaces those broad policies with role-aware access controls.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND is_active = true
      AND role = 'super_admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_enquiries_enquiry_id ON public.enquiries(enquiry_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_lead_status ON public.enquiries(lead_status);
CREATE INDEX IF NOT EXISTS idx_quotations_number ON public.quotations(quotation_number);
CREATE INDEX IF NOT EXISTS idx_quotations_created_at ON public.quotations(created_at DESC);

-- RLS Policies
-- Public submissions
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Public can submit enquiries'
  ) THEN
    CREATE POLICY "Public can submit enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Staff can view enquiries'
  ) THEN
    CREATE POLICY "Staff can view enquiries" ON public.enquiries FOR SELECT USING (public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Staff can update enquiries'
  ) THEN
    CREATE POLICY "Staff can update enquiries" ON public.enquiries FOR UPDATE USING (public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'enquiries' AND policyname = 'Staff can delete enquiries'
  ) THEN
    CREATE POLICY "Staff can delete enquiries" ON public.enquiries FOR DELETE USING (public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'quotations' AND policyname = 'Staff can manage quotations'
  ) THEN
    CREATE POLICY "Staff can manage quotations" ON public.quotations FOR ALL USING (public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'quotation_items' AND policyname = 'Staff can manage quotation items'
  ) THEN
    CREATE POLICY "Staff can manage quotation items" ON public.quotation_items FOR ALL USING (public.is_admin());
  END IF;
END $$;
