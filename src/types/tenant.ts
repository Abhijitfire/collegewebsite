export type InstitutionTemplateType = "nursing" | "teacher_training" | "general";

export type UserRole =
  | "super_admin"
  | "institution_admin"
  | "admission_staff"
  | "content_editor"
  | "student";

export type ApplicationStatus =
  | "Submitted"
  | "Under Review"
  | "Documents Required"
  | "Shortlisted"
  | "Approved"
  | "Rejected"
  | "Withdrawn";

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Follow-up Required"
  | "Converted"
  | "Closed";

export interface InstitutionTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
}

export interface Institution {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  templateType: InstitutionTemplateType;
  tagline: string;
  description: string;
  isDemo: boolean;
  demoLabel: string;
  establishedYear: number;
  location: string;
  address: string;
  phone: string;
  email: string;
  officeHours: string;
  mapEmbedUrl?: string;
  logoText: string;
  heroImage: string;
  heroHeadline: string;
  heroSubheadline: string;
  announcementBar: string;
  principalName: string;
  principalTitle: string;
  principalMessage: string;
  mission: string;
  vision: string;
  theme: InstitutionTheme;
  highlights: { title: string; description: string; icon: string }[];
  faqs: { question: string; answer: string }[];
}

export interface Course {
  id: string;
  institutionId: string;
  slug: string;
  name: string;
  category: string;
  duration: string;
  eligibility: string;
  intakeCapacity?: number;
  admissionStatus: "Open" | "Closing Soon" | "Closed";
  description: string;
  curriculumHighlights: string[];
  careerProspects: string[];
  featured: boolean;
}

export interface FacultyMember {
  id: string;
  institutionId: string;
  name: string;
  designation: string;
  department: string;
  qualifications: string;
  experience: string;
  imageUrl: string;
}

export interface Facility {
  id: string;
  institutionId: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  approved: boolean;
}

export interface Notice {
  id: string;
  institutionId: string;
  title: string;
  category: "Admission" | "Academic" | "Examination" | "Events" | "Downloads";
  publishedAt: string;
  summary: string;
  attachmentUrl?: string;
  isPinned?: boolean;
}

export interface GalleryImage {
  id: string;
  institutionId: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Enquiry {
  id: string;
  institutionId: string;
  studentName: string;
  phone: string;
  email: string;
  courseId?: string;
  courseName: string;
  message: string;
  consent: boolean;
  status: EnquiryStatus;
  assignedTo?: string;
  followUpDate?: string;
  internalNotes?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  institutionId: string;
  referenceNumber: string;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  mobile: string;
  email: string;
  address: string;
  previousQualification: string;
  boardOrUniversity: string;
  passingYear: string;
  marksPercentage: string;
  courseId: string;
  courseName: string;
  preferredSession: string;
  admissionCategory?: string;
  status: ApplicationStatus;
  documents: { name: string; type: string; uploadedAt: string }[];
  internalNotes?: string;
  submittedAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  institutionId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  createdAt: string;
}
