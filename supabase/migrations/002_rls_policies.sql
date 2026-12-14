-- CampusConnect Row Level Security (RLS) Policies
-- Enforces strict tenant isolation at the database layer.

ALTER TABLE institutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE institution_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper: check if current user is a member of the given institution with any of the allowed roles
CREATE OR REPLACE FUNCTION has_institution_role(target_institution_id UUID, allowed_roles TEXT[])
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM users u
    WHERE u.id = auth.uid() AND u.is_super_admin = TRUE
  ) OR EXISTS (
    SELECT 1 FROM institution_memberships m
    WHERE m.institution_id = target_institution_id
      AND m.user_id = auth.uid()
      AND m.role = ANY(allowed_roles)
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Public published content policies
CREATE POLICY "Public can view published institutions"
  ON institutions FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can view institution settings"
  ON institution_settings FOR SELECT USING (TRUE);

CREATE POLICY "Public can view published courses"
  ON courses FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can view published notices"
  ON notices FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can view published faculty"
  ON faculty FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can view approved facilities"
  ON facilities FOR SELECT USING (approved = TRUE);

CREATE POLICY "Public can view published gallery"
  ON gallery_images FOR SELECT USING (is_published = TRUE);

-- Public enquiry submission (INSERT only; no public SELECT)
CREATE POLICY "Public can submit enquiries"
  ON enquiries FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Staff can view institution enquiries"
  ON enquiries FOR SELECT
  USING (has_institution_role(institution_id, ARRAY['institution_admin', 'admission_staff']));

CREATE POLICY "Staff can update institution enquiries"
  ON enquiries FOR UPDATE
  USING (has_institution_role(institution_id, ARRAY['institution_admin', 'admission_staff']));

-- Applications: students see only their own; staff see only their institution's
CREATE POLICY "Public/Students can submit applications"
  ON applications FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Students can view own applications"
  ON applications FOR SELECT
  USING (student_user_id = auth.uid() OR has_institution_role(institution_id, ARRAY['institution_admin', 'admission_staff']));

CREATE POLICY "Staff can update institution applications"
  ON applications FOR UPDATE
  USING (has_institution_role(institution_id, ARRAY['institution_admin', 'admission_staff']));

-- Application documents: strictly private to owning student or institution staff
CREATE POLICY "Staff and owning student can view application documents"
  ON application_documents FOR SELECT
  USING (
    has_institution_role(institution_id, ARRAY['institution_admin', 'admission_staff'])
    OR EXISTS (
      SELECT 1 FROM applications a
      WHERE a.id = application_documents.application_id
        AND a.student_user_id = auth.uid()
    )
  );

-- Audit logs: institution admins only
CREATE POLICY "Admins can view institution audit logs"
  ON audit_logs FOR SELECT
  USING (has_institution_role(institution_id, ARRAY['institution_admin']));
