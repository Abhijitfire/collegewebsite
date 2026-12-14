import { NextRequest, NextResponse } from "next/server";
import { trackApplicationByRef } from "@/lib/tenant-store";

export async function GET(req: NextRequest) {
  const institutionId = req.nextUrl.searchParams.get("institutionId");
  const ref = req.nextUrl.searchParams.get("ref");

  if (!institutionId || !ref) {
    return NextResponse.json(
      { error: "institutionId and ref are required" },
      { status: 400 }
    );
  }

  const result = trackApplicationByRef(institutionId, ref);
  if (!result) {
    return NextResponse.json(
      { error: "No application found for this reference number." },
      { status: 404 }
    );
  }

  return NextResponse.json({ tracking: result });
}
