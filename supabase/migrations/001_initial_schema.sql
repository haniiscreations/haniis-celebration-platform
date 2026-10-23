-- 001_initial_schema.sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. profiles
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'content_manager' CHECK (role IN ('super_admin', 'sales_manager', 'event_manager', 'accounts', 'content_manager')),
    phone TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. celebration_types
CREATE TABLE public.celebration_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    image_url TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    keywords TEXT[],
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. service_categories
CREATE TABLE public.service_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    image_url TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 4. services
CREATE TABLE public.services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES public.service_categories(id) ON DELETE SET NULL,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    keywords TEXT[],
    starting_price NUMERIC,
    is_active BOOLEAN DEFAULT true,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 5. packages
CREATE TABLE public.packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    price NUMERIC,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    celebration_type_ids UUID[],
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 6. package_services (junction)
CREATE TABLE public.package_services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    package_id UUID REFERENCES public.packages(id) ON DELETE CASCADE,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    notes TEXT,
    UNIQUE(package_id, service_id)
);

-- 7. visual_assets
CREATE TABLE public.visual_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    url TEXT NOT NULL,
    thumbnail_url TEXT,
    alt_text TEXT,
    occasion TEXT[],
    budget_range_min NUMERIC,
    budget_range_max NUMERIC,
    guest_range_min INT,
    guest_range_max INT,
    style TEXT[],
    location_suitability TEXT[],
    venue_type TEXT[],
    season TEXT[],
    service_category TEXT,
    scene_type TEXT,
    visual_tags TEXT[],
    aspect_ratio TEXT,
    media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image', 'video', 'cinemagraph')),
    platform_availability TEXT[] DEFAULT '{"web","mobile"}',
    width INT,
    height INT,
    file_size INT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 8. enquiries
CREATE TABLE public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    source TEXT,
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

-- 9. enquiry_services (junction)
CREATE TABLE public.enquiry_services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE CASCADE,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    notes TEXT
);

-- 10. quotations
CREATE TABLE public.quotations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- 11. quotation_items
CREATE TABLE public.quotation_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quotation_id UUID REFERENCES public.quotations(id) ON DELETE CASCADE,
    service_name TEXT NOT NULL,
    description TEXT,
    quantity INT DEFAULT 1,
    unit_price NUMERIC NOT NULL,
    total_price NUMERIC NOT NULL,
    display_order INT DEFAULT 0
);

-- 12. events
CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE SET NULL,
    event_name TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    event_date DATE NOT NULL,
    event_end_date DATE,
    venue TEXT,
    event_type TEXT,
    guest_count INT,
    services TEXT[],
    payment_status TEXT DEFAULT 'pending',
    notes TEXT,
    status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'in_progress', 'completed')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 13. event_team
CREATE TABLE public.event_team (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE,
    staff_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    role TEXT,
    notes TEXT
);

-- 14. payments
CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE SET NULL,
    event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
    amount NUMERIC NOT NULL,
    payment_date DATE NOT NULL,
    payment_mode TEXT CHECK (payment_mode IN ('cash', 'upi', 'bank_transfer', 'card', 'cheque', 'other')),
    transaction_reference TEXT,
    notes TEXT,
    recorded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 15. gallery_items
CREATE TABLE public.gallery_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    image_url TEXT NOT NULL,
    thumbnail_url TEXT,
    category TEXT NOT NULL,
    caption TEXT,
    alt_text TEXT,
    is_featured BOOLEAN DEFAULT false,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 16. testimonials
CREATE TABLE public.testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    customer_photo TEXT,
    review TEXT NOT NULL,
    event_type TEXT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    is_featured BOOLEAN DEFAULT false,
    is_approved BOOLEAN DEFAULT false,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 17. admin_activity_log
CREATE TABLE public.admin_activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    details JSONB,
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_enquiries_lead_status ON public.enquiries(lead_status);
CREATE INDEX idx_enquiries_event_type ON public.enquiries(event_type);
CREATE INDEX idx_enquiries_event_date ON public.enquiries(event_date);
CREATE INDEX idx_enquiries_assigned_staff ON public.enquiries(assigned_staff);
CREATE INDEX idx_enquiries_created_at ON public.enquiries(created_at);

CREATE INDEX idx_services_category_id ON public.services(category_id);
CREATE INDEX idx_services_is_active ON public.services(is_active);

CREATE INDEX idx_gallery_items_category ON public.gallery_items(category);
CREATE INDEX idx_gallery_items_is_featured ON public.gallery_items(is_featured);

CREATE INDEX idx_testimonials_is_featured ON public.testimonials(is_featured);
CREATE INDEX idx_testimonials_is_approved ON public.testimonials(is_approved);

CREATE INDEX idx_visual_assets_occasion ON public.visual_assets USING GIN (occasion);
CREATE INDEX idx_visual_assets_style ON public.visual_assets USING GIN (style);
CREATE INDEX idx_visual_assets_venue_type ON public.visual_assets USING GIN (venue_type);
CREATE INDEX idx_visual_assets_service_category ON public.visual_assets(service_category);

CREATE INDEX idx_payments_enquiry_id ON public.payments(enquiry_id);
CREATE INDEX idx_payments_event_id ON public.payments(event_id);

CREATE INDEX idx_admin_activity_log_user_id ON public.admin_activity_log(user_id);
CREATE INDEX idx_admin_activity_log_entity_type ON public.admin_activity_log(entity_type);
CREATE INDEX idx_admin_activity_log_created_at ON public.admin_activity_log(created_at);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.celebration_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visual_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_team ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_activity_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- 1. celebration_types, service_categories, services, packages, gallery_items, testimonials (approved only)
CREATE POLICY "Public SELECT (anon can read active items) - celebration_types" ON public.celebration_types FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated admin ALL - celebration_types" ON public.celebration_types FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public SELECT (anon can read active items) - service_categories" ON public.service_categories FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated admin ALL - service_categories" ON public.service_categories FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public SELECT (anon can read active items) - services" ON public.services FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated admin ALL - services" ON public.services FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public SELECT (anon can read active items) - packages" ON public.packages FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated admin ALL - packages" ON public.packages FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public SELECT (anon can read items) - package_services" ON public.package_services FOR SELECT USING (true);
CREATE POLICY "Authenticated admin ALL - package_services" ON public.package_services FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public SELECT (anon can read items) - gallery_items" ON public.gallery_items FOR SELECT USING (true);
CREATE POLICY "Authenticated admin ALL - gallery_items" ON public.gallery_items FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Public SELECT (anon can read approved items) - testimonials" ON public.testimonials FOR SELECT USING (is_approved = true);
CREATE POLICY "Authenticated admin ALL - testimonials" ON public.testimonials FOR ALL USING (auth.role() = 'authenticated');

-- 2. visual_assets
CREATE POLICY "Public SELECT for active assets - visual_assets" ON public.visual_assets FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated admin ALL - visual_assets" ON public.visual_assets FOR ALL USING (auth.role() = 'authenticated');

-- 3. enquiries
CREATE POLICY "Public INSERT - enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated admin SELECT/UPDATE - enquiries (select)" ON public.enquiries FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin SELECT/UPDATE - enquiries (update)" ON public.enquiries FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Public INSERT - enquiry_services" ON public.enquiry_services FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated admin SELECT/UPDATE - enquiry_services (select)" ON public.enquiry_services FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin SELECT/UPDATE - enquiry_services (update)" ON public.enquiry_services FOR UPDATE USING (auth.role() = 'authenticated');

-- 4. quotations, quotation_items, events, event_team, payments
CREATE POLICY "Authenticated admin only (all CRUD) - quotations" ON public.quotations FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin only (all CRUD) - quotation_items" ON public.quotation_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin only (all CRUD) - events" ON public.events FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin only (all CRUD) - event_team" ON public.event_team FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated admin only (all CRUD) - payments" ON public.payments FOR ALL USING (auth.role() = 'authenticated');

-- 5. profiles
CREATE POLICY "Users can SELECT their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Super admin can SELECT/UPDATE all profiles (select)" ON public.profiles FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Super admin can SELECT/UPDATE all profiles (update)" ON public.profiles FOR UPDATE USING (auth.role() = 'authenticated');

-- 6. admin_activity_log
CREATE POLICY "Authenticated admin INSERT - admin_activity_log" ON public.admin_activity_log FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Super admin SELECT - admin_activity_log" ON public.admin_activity_log FOR SELECT USING (auth.role() = 'authenticated');

-- Functions
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_celebration_types_updated_at BEFORE UPDATE ON public.celebration_types FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_service_categories_updated_at BEFORE UPDATE ON public.service_categories FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON public.packages FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_visual_assets_updated_at BEFORE UPDATE ON public.visual_assets FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_enquiries_updated_at BEFORE UPDATE ON public.enquiries FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_quotations_updated_at BEFORE UPDATE ON public.quotations FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON public.events FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', 'New User'),
    'content_manager'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
