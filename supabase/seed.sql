-- supabase/seed.sql

-- Seed Celebration Types
INSERT INTO public.celebration_types (slug, name, description, is_active, display_order) VALUES
('weddings', 'Weddings', 'Complete wedding celebration services', true, 1),
('birthdays', 'Birthdays', 'Memorable birthday parties for all ages', true, 2),
('corporate', 'Corporate Events', 'Professional corporate gatherings and events', true, 3),
('anniversaries', 'Anniversaries', 'Special anniversary celebrations', true, 4)
ON CONFLICT (slug) DO NOTHING;

-- Seed Service Categories
INSERT INTO public.service_categories (slug, name, description, is_active, display_order) VALUES
('venue', 'Venue Selection', 'Find the perfect location for your event', true, 1),
('catering', 'Catering', 'Delicious food and beverage options', true, 2),
('decor', 'Decoration', 'Beautiful decorations to set the mood', true, 3),
('entertainment', 'Entertainment', 'Music, performers, and activities', true, 4),
('photography', 'Photography & Videography', 'Capture your special moments', true, 5),
('makeup', 'Makeup & Styling', 'Professional styling services', true, 6)
ON CONFLICT (slug) DO NOTHING;

-- Seed Services
INSERT INTO public.services (slug, name, description, category_id, is_active, display_order) 
SELECT 'premium-venue', 'Premium Banquet Hall', 'Luxurious indoor banquet hall', id, true, 1 FROM public.service_categories WHERE slug = 'venue'
UNION ALL
SELECT 'outdoor-lawn', 'Outdoor Lawn', 'Spacious outdoor lawn', id, true, 2 FROM public.service_categories WHERE slug = 'venue'
UNION ALL
SELECT 'buffet-catering', 'Premium Buffet', 'Extensive multi-cuisine buffet', id, true, 1 FROM public.service_categories WHERE slug = 'catering'
UNION ALL
SELECT 'floral-decor', 'Floral Decoration', 'Fresh flower decoration', id, true, 1 FROM public.service_categories WHERE slug = 'decor'
UNION ALL
SELECT 'dj-setup', 'DJ Setup', 'Professional DJ with sound system', id, true, 1 FROM public.service_categories WHERE slug = 'entertainment'
UNION ALL
SELECT 'wedding-photography', 'Wedding Photography', 'Full day photography coverage', id, true, 1 FROM public.service_categories WHERE slug = 'photography'
ON CONFLICT (slug) DO NOTHING;
