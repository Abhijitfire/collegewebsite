import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createApplication,
  getApplicationsByInstitution,
  updateApplicationStatus,
} from "@/lib/tenant-store";
import { ApplicationStatus } from "@/types/tenant";

const applicationSchema = z.object({
  institutionId: z.string().min(1),
  institutionShortName: z.string().min(2),
  fullName: z.string().min(2),
  dateOfBirth: z.string().min(4),
  gender: z.string().min(1),
  mobile: z.string().min(8),
  email: z.string().email(),
  address: z.string().min(5),
  previousQualification: z.string().min(2),
  boardOrUniversity: z.string().min(2),
  passingYear: z.string().min(4),
  marksPercentage: z.string().min(1),
  courseId: z.string().min(1),
  courseName: z.string().min(1),
  preferredSession: z.string().min(2),
  admissionCategory: z.string().optional(),
  documents: z
    .array(
      z.object({
        name: z.string(),
        type: z.string(),
        uploadedAt: z.string(),
      })
    )
    .default([]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = applicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid application payload",
        },
        { status: 400 }
      );
    }

    const { institutionShortName, ...appData } = parsed.data;
    const application = createApplication(institutionShortName, appData);

    return NextResponse.json({ application }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const institutionId = req.nextUrl.searchParams.get("institutionId");
  if (!institutionId) {
    return NextResponse.json(
      { error: "institutionId is required" },
      { status: 400 }
    );
  }
  const applications = getApplicationsByInstitution(institutionId);
  return NextResponse.json({ applications });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      institutionId,
      applicationId,
      status,
      actorName,
      internalNotes,
    } = body as {
      institutionId: string;
      applicationId: string;
      status: ApplicationStatus;
      actorName?: string;
      internalNotes?: string;
    };

    if (!institutionId || !applicationId || !status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const updated = updateApplicationStatus(
      institutionId,
      applicationId,
      status,
      actorName || "Institution Admin (Demo)",
      internalNotes
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ application: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update application" },
      { status: 500 }
    );
  }
}
