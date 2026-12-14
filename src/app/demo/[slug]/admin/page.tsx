import { notFound } from "next/navigation";
import {
  getApplicationsByInstitution,
  getAuditLogsByInstitution,
  getCoursesByInstitution,
  getEnquiriesByInstitution,
  getInstitutionBySlug,
  getNoticesByInstitution,
} from "@/lib/tenant-store";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const enquiries = getEnquiriesByInstitution(institution.id);
  const applications = getApplicationsByInstitution(institution.id);
  const auditLogs = getAuditLogsByInstitution(institution.id);
  const courses = getCoursesByInstitution(institution.id);
  const notices = getNoticesByInstitution(institution.id);

  return (
    <AdminDashboard
      institution={institution}
      initialEnquiries={enquiries}
      initialApplications={applications}
      initialAuditLogs={auditLogs}
      courses={courses}
      notices={notices}
    />
  );
}
