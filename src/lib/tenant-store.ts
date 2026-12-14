import {
  DEMO_INSTITUTIONS,
  DEMO_COURSES,
  DEMO_FACULTY,
  DEMO_FACILITIES,
  DEMO_NOTICES,
  DEMO_GALLERY,
  DEMO_ENQUIRIES,
  DEMO_APPLICATIONS,
  DEMO_AUDIT_LOGS,
} from "@/data/demo-institutions";
import {
  Institution,
  Course,
  FacultyMember,
  Facility,
  Notice,
  GalleryImage,
  Enquiry,
  Application,
  AuditLog,
  ApplicationStatus,
  EnquiryStatus,
} from "@/types/tenant";
import { generateApplicationRef } from "@/lib/utils";

// In-memory store for demo mode when Supabase env vars are not configured.
// All records are strictly scoped by institutionId.
const enquiriesStore: Enquiry[] = [...DEMO_ENQUIRIES];
const applicationsStore: Application[] = [...DEMO_APPLICATIONS];
const auditLogsStore: AuditLog[] = [...DEMO_AUDIT_LOGS];
const noticesStore: Notice[] = [...DEMO_NOTICES];
const coursesStore: Course[] = [...DEMO_COURSES];

export function getAllDemoInstitutions(): Institution[] {
  return DEMO_INSTITUTIONS;
}

export function getInstitutionBySlug(slug: string): Institution | undefined {
  return DEMO_INSTITUTIONS.find((inst) => inst.slug === slug);
}

export function getCoursesByInstitution(institutionId: string): Course[] {
  return coursesStore.filter((c) => c.institutionId === institutionId);
}

export function getCourseBySlug(
  institutionId: string,
  courseSlug: string
): Course | undefined {
  return coursesStore.find(
    (c) => c.institutionId === institutionId && c.slug === courseSlug
  );
}

export function getFacultyByInstitution(
  institutionId: string
): FacultyMember[] {
  return DEMO_FACULTY.filter((f) => f.institutionId === institutionId);
}

export function getFacilitiesByInstitution(institutionId: string): Facility[] {
  return DEMO_FACILITIES.filter(
    (f) => f.institutionId === institutionId && f.approved
  );
}

export function getNoticesByInstitution(institutionId: string): Notice[] {
  return noticesStore
    .filter((n) => n.institutionId === institutionId)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getGalleryByInstitution(
  institutionId: string
): GalleryImage[] {
  return DEMO_GALLERY.filter((g) => g.institutionId === institutionId);
}

export function getEnquiriesByInstitution(institutionId: string): Enquiry[] {
  return enquiriesStore
    .filter((e) => e.institutionId === institutionId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export function getApplicationsByInstitution(
  institutionId: string
): Application[] {
  return applicationsStore
    .filter((a) => a.institutionId === institutionId)
    .sort(
      (a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
}

/**
 * Public-safe application tracking: returns only non-sensitive status fields
 * scoped strictly to the requested institutionId.
 */
export function trackApplicationByRef(
  institutionId: string,
  referenceNumber: string
): {
  referenceNumber: string;
  courseName: string;
  preferredSession: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
} | null {
  const normalized = referenceNumber.trim().toUpperCase();
  const app = applicationsStore.find(
    (a) =>
      a.institutionId === institutionId &&
      a.referenceNumber.toUpperCase() === normalized
  );
  if (!app) return null;

  return {
    referenceNumber: app.referenceNumber,
    courseName: app.courseName,
    preferredSession: app.preferredSession,
    status: app.status,
    submittedAt: app.submittedAt,
    updatedAt: app.updatedAt,
  };
}

export function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "createdAt">
): Enquiry {
  const newEnquiry: Enquiry = {
    ...input,
    id: `enq-${Date.now()}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  enquiriesStore.unshift(newEnquiry);
  return newEnquiry;
}

export function updateEnquiryStatus(
  institutionId: string,
  enquiryId: string,
  status: EnquiryStatus,
  internalNotes?: string
): Enquiry | null {
  const idx = enquiriesStore.findIndex(
    (e) => e.id === enquiryId && e.institutionId === institutionId
  );
  if (idx === -1) return null;
  enquiriesStore[idx] = {
    ...enquiriesStore[idx],
    status,
    ...(internalNotes !== undefined ? { internalNotes } : {}),
  };
  return enquiriesStore[idx];
}

export function createApplication(
  institutionShortName: string,
  input: Omit<
    Application,
    "id" | "referenceNumber" | "status" | "submittedAt" | "updatedAt"
  >
): Application {
  const now = new Date().toISOString();
  const referenceNumber = generateApplicationRef(institutionShortName);
  const newApp: Application = {
    ...input,
    id: `app-${Date.now()}`,
    referenceNumber,
    status: "Submitted",
    submittedAt: now,
    updatedAt: now,
  };
  applicationsStore.unshift(newApp);
  auditLogsStore.unshift({
    id: `aud-${Date.now()}`,
    institutionId: input.institutionId,
    actorName: input.fullName,
    actorRole: "student",
    action: "APPLICATION_SUBMITTED",
    entityType: "application",
    entityId: referenceNumber,
    details: `Submitted online application for ${input.courseName}`,
    createdAt: now,
  });
  return newApp;
}

export function updateApplicationStatus(
  institutionId: string,
  applicationId: string,
  status: ApplicationStatus,
  actorName: string,
  internalNotes?: string
): Application | null {
  const idx = applicationsStore.findIndex(
    (a) => a.id === applicationId && a.institutionId === institutionId
  );
  if (idx === -1) return null;

  const previousStatus = applicationsStore[idx].status;
  const now = new Date().toISOString();
  applicationsStore[idx] = {
    ...applicationsStore[idx],
    status,
    updatedAt: now,
    ...(internalNotes !== undefined ? { internalNotes } : {}),
  };

  auditLogsStore.unshift({
    id: `aud-${Date.now()}`,
    institutionId,
    actorName,
    actorRole: "institution_admin",
    action: "STATUS_UPDATE",
    entityType: "application",
    entityId: applicationsStore[idx].referenceNumber,
    details: `Updated status from ${previousStatus} to ${status}`,
    createdAt: now,
  });

  return applicationsStore[idx];
}

export function getAuditLogsByInstitution(institutionId: string): AuditLog[] {
  return auditLogsStore
    .filter((l) => l.institutionId === institutionId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}
