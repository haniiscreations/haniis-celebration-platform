-- Secure the application tables for a fresh Supabase project.
-- Public enquiry submissions are accepted only through the server-side API
-- using the service-role key. Staff access is based on active profile roles.

CREATE OR REPLACE FUNCTION public.has_any_role(allowed_roles TEXT[])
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
      AND role = ANY (allowed_roles)
  );
$$;

REVOKE ALL ON FUNCTION public.has_any_role(TEXT[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_any_role(TEXT[]) TO authenticated;

ALTER TABLE public.quotations
  ADD COLUMN IF NOT EXISTS public_token UUID DEFAULT gen_random_uuid();

UPDATE public.quotations
SET public_token = gen_random_uuid()
WHERE public_token IS NULL;

ALTER TABLE public.quotations
  ALTER COLUMN public_token SET DEFAULT gen_random_uuid(),
  ALTER COLUMN public_token SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_quotations_public_token
  ON public.quotations(public_token);

CREATE OR REPLACE FUNCTION public.get_public_quotation(quotation_token UUID)
RETURNS JSONB
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT jsonb_build_object(
    'quotation', jsonb_build_object(
      'id', q.id,
      'quotation_number', q.quotation_number,
      'customer_name', q.customer_name,
      'event_type', q.event_type,
      'event_date', q.event_date,
      'event_location', q.event_location,
      'subtotal', q.subtotal,
      'discount_percent', q.discount_percent,
      'discount_amount', q.discount_amount,
      'tax_percent', q.tax_percent,
      'tax_amount', q.tax_amount,
      'total', q.total,
      'advance_amount', q.advance_amount,
      'balance_amount', q.balance_amount,
      'terms', q.terms,
      'validity_date', q.validity_date,
      'status', q.status,
      'created_at', q.created_at
    ),
    'items', COALESCE(
      (
        SELECT jsonb_agg(
          jsonb_build_object(
            'id', qi.id,
            'service_name', qi.service_name,
            'description', qi.description,
            'quantity', qi.quantity,
            'unit_price', qi.unit_price,
            'total_price', qi.total_price
          )
          ORDER BY qi.display_order
        )
        FROM public.quotation_items AS qi
        WHERE qi.quotation_id = q.id
      ),
      '[]'::jsonb
    )
  )
  FROM public.quotations AS q
  WHERE q.public_token = quotation_token
    AND q.status IN ('sent', 'accepted');
$$;

REVOKE ALL ON FUNCTION public.get_public_quotation(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_quotation(UUID) TO anon, authenticated;

-- Remove the broad policies created by the initial migrations before
-- installing role-aware policies.
DO $$
DECLARE
  policy_record RECORD;
BEGIN
  FOR policy_record IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = ANY (ARRAY[
        'profiles', 'celebration_types', 'service_categories', 'services',
        'packages', 'package_services', 'visual_assets', 'enquiries',
        'enquiry_services', 'quotations', 'quotation_items', 'events',
        'event_team', 'payments', 'gallery_items', 'testimonials',
        'admin_activity_log'
      ])
  LOOP
    EXECUTE format(
      'DROP POLICY IF EXISTS %I ON %I.%I',
      policy_record.policyname,
      policy_record.schemaname,
      policy_record.tablename
    );
  END LOOP;
END
$$;

-- Profiles are provisioned by the auth.users trigger in migration 001.
-- New accounts receive the least-privileged content_manager role.
CREATE POLICY "Staff can read own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR public.has_any_role(ARRAY['super_admin']));
CREATE POLICY "Authorized staff can read active staff directory"
  ON public.profiles FOR SELECT TO authenticated
  USING (
    is_active
    AND public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager', 'accounts'])
  );
CREATE POLICY "Super admins can manage profiles"
  ON public.profiles FOR UPDATE TO authenticated
  USING (public.has_any_role(ARRAY['super_admin']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin']));

-- Public catalog reads; catalog changes are restricted to authorized staff.
CREATE POLICY "Public can read active celebration types"
  ON public.celebration_types FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "Staff can manage celebration types"
  ON public.celebration_types FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read active service categories"
  ON public.service_categories FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "Staff can manage service categories"
  ON public.service_categories FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read active services"
  ON public.services FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "Staff can manage services"
  ON public.services FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read active packages"
  ON public.packages FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "Staff can manage packages"
  ON public.packages FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read package services"
  ON public.package_services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Staff can manage package services"
  ON public.package_services FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read active visual assets"
  ON public.visual_assets FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "Staff can manage visual assets"
  ON public.visual_assets FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read gallery items"
  ON public.gallery_items FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Staff can manage gallery items"
  ON public.gallery_items FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

CREATE POLICY "Public can read approved testimonials"
  ON public.testimonials FOR SELECT TO anon, authenticated USING (is_approved);
CREATE POLICY "Staff can manage testimonials"
  ON public.testimonials FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'content_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'content_manager']));

-- CRM records are visible only to active staff. Public writes are performed
-- through the validated server route, which uses the service-role client.
CREATE POLICY "Staff can read enquiries"
  ON public.enquiries FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager', 'accounts']));
CREATE POLICY "Sales staff can manage enquiries"
  ON public.enquiries FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']));

CREATE POLICY "Staff can read enquiry services"
  ON public.enquiry_services FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager', 'accounts']));
CREATE POLICY "Sales staff can manage enquiry services"
  ON public.enquiry_services FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager']));

-- Public proposals are returned only by get_public_quotation(token), which
-- excludes private customer fields and draft quotations.
CREATE POLICY "Staff can read quotations"
  ON public.quotations FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']));
CREATE POLICY "Authorized staff can manage quotations"
  ON public.quotations FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']));

CREATE POLICY "Staff can read quotation items"
  ON public.quotation_items FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']));
CREATE POLICY "Authorized staff can manage quotation items"
  ON public.quotation_items FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']));

CREATE POLICY "Staff can read events"
  ON public.events FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager', 'accounts']));
CREATE POLICY "Event staff can manage events"
  ON public.events FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']));

CREATE POLICY "Staff can read event teams"
  ON public.event_team FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']));
CREATE POLICY "Event staff can manage event teams"
  ON public.event_team FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager']));

CREATE POLICY "Staff can read payments"
  ON public.payments FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']));
CREATE POLICY "Accounts staff can manage payments"
  ON public.payments FOR ALL TO authenticated
  USING (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']))
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'accounts']));

CREATE POLICY "Staff can read activity log"
  ON public.admin_activity_log FOR SELECT TO authenticated
  USING (public.has_any_role(ARRAY['super_admin']));
CREATE POLICY "Staff can append activity log"
  ON public.admin_activity_log FOR INSERT TO authenticated
  WITH CHECK (public.has_any_role(ARRAY['super_admin', 'sales_manager', 'event_manager', 'accounts', 'content_manager']));
