import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createEnquiry,
  getEnquiriesByInstitution,
  updateEnquiryStatus,
} from "@/lib/tenant-store";
import { EnquiryStatus } from "@/types/tenant";

const enquirySchema = z.object({
  institutionId: z.string().min(1),
  studentName: z.string().min(2, "Name is required"),
  phone: z.string().min(8, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  courseId: z.string().optional(),
  courseName: z.string().min(1),
  message: z.string().max(1000).optional().default(""),
  consent: z.boolean().refine((v) => v === true, {
    message: "Consent is required",
  }),
  website: z.string().optional(), // honeypot
});

// Simple in-memory rate limiter per IP
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    if (entry && entry.resetAt > now && entry.count >= 10) {
      return NextResponse.json(
        { error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }
    rateLimitMap.set(ip, {
      count: entry && entry.resetAt > now ? entry.count + 1 : 1,
      resetAt: entry && entry.resetAt > now ? entry.resetAt : now + 60_000,
    });

    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry data" },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const created = createEnquiry({
      institutionId: parsed.data.institutionId,
      studentName: parsed.data.studentName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      courseId: parsed.data.courseId,
      courseName: parsed.data.courseName,
      message: parsed.data.message || "",
      consent: parsed.data.consent,
    });

    return NextResponse.json({ enquiry: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process enquiry" },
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
  const enquiries = getEnquiriesByInstitution(institutionId);
  return NextResponse.json({ enquiries });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { institutionId, enquiryId, status, internalNotes } = body as {
      institutionId: string;
      enquiryId: string;
      status: EnquiryStatus;
      internalNotes?: string;
    };
    if (!institutionId || !enquiryId || !status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    const updated = updateEnquiryStatus(
      institutionId,
      enquiryId,
      status,
      internalNotes
    );
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ enquiry: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update enquiry" },
      { status: 500 }
    );
  }
}
