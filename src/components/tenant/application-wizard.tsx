"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileUp,
  ShieldCheck,
} from "lucide-react";
import { Course, Institution } from "@/types/tenant";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ApplicationWizardProps {
  institution: Institution;
  courses: Course[];
}

const STEPS = [
  "Personal Info",
  "Academic Info",
  "Course Selection",
  "Documents",
  "Review",
  "Submitted",
];

export function ApplicationWizard({
  institution,
  courses,
}: ApplicationWizardProps) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);

  // Form State
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("Female");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [previousQualification, setPreviousQualification] = useState(
    "Higher Secondary (10+2)"
  );
  const [boardOrUniversity, setBoardOrUniversity] = useState("");
  const [passingYear, setPassingYear] = useState("2026");
  const [marksPercentage, setMarksPercentage] = useState("");

  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [preferredSession, setPreferredSession] = useState("2026–27");
  const [admissionCategory, setAdmissionCategory] = useState("General");

  const [documents, setDocuments] = useState<
    { name: string; type: string; uploadedAt: string }[]
  >([]);
  const [consent, setConsent] = useState(false);

  const selectedCourse = courses.find((c) => c.id === courseId);

  function handleFileAdd(type: string, fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be under 5 MB.");
      return;
    }
    setError(null);
    setDocuments((prev) => [
      ...prev.filter((d) => d.type !== type),
      {
        name: file.name,
        type,
        uploadedAt: new Date().toISOString().slice(0, 10),
      },
    ]);
  }

  function nextStep() {
    setError(null);
    if (step === 0) {
      if (!fullName || !dateOfBirth || !mobile || !email || !address) {
        setError("Please complete all required personal details.");
        return;
      }
    }
    if (step === 1) {
      if (!previousQualification || !boardOrUniversity || !marksPercentage) {
        setError("Please complete all required academic details.");
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 5));
  }

  async function handleFinalSubmit() {
    if (!consent) {
      setError("Please confirm the declaration before submitting.");
      return;
    }
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          institutionId: institution.id,
          institutionShortName: institution.shortName,
          fullName,
          dateOfBirth,
          gender,
          mobile,
          email,
          address,
          previousQualification,
          boardOrUniversity,
          passingYear,
          marksPercentage,
          courseId,
          courseName: selectedCourse?.name || "Selected Course",
          preferredSession,
          admissionCategory,
          documents,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed.");
      }
      setReferenceNumber(data.application.referenceNumber);
      setStep(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress Stepper */}
      <div className="flex flex-wrap items-center gap-2">
        {STEPS.map((label, idx) => (
          <div
            key={label}
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium border ${
              idx === step
                ? "bg-primary text-white border-primary"
                : idx < step
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-white text-foreground/55 border-border-subtle"
            }`}
          >
            <span>{idx + 1}.</span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <Card className="p-6 sm:p-8">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold">
              Step 1: Personal Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Full Name *
                </label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="As per academic records"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Date of Birth *
                </label>
                <Input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Gender *
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-border-subtle bg-white px-3 text-sm"
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Mobile Number *
                </label>
                <Input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98000 00000"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium">
                  Email Address *
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="applicant@example.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium">
                  Residential Address *
                </label>
                <Textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full postal address with PIN code"
                />
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold">
              Step 2: Academic Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Previous Qualification *
                </label>
                <Input
                  value={previousQualification}
                  onChange={(e) => setPreviousQualification(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Board / University *
                </label>
                <Input
                  value={boardOrUniversity}
                  onChange={(e) => setBoardOrUniversity(e.target.value)}
                  placeholder="e.g., WBCHSE / CBSE / NBU"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Passing Year *
                </label>
                <Input
                  value={passingYear}
                  onChange={(e) => setPassingYear(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Marks / Percentage *
                </label>
                <Input
                  value={marksPercentage}
                  onChange={(e) => setMarksPercentage(e.target.value)}
                  placeholder="e.g., 78.5%"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold">
              Step 3: Course Selection
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium">
                  Select Programme *
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-border-subtle bg-white px-3 text-sm"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.duration})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Preferred Session
                </label>
                <select
                  value={preferredSession}
                  onChange={(e) => setPreferredSession(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-border-subtle bg-white px-3 text-sm"
                >
                  <option>2026–27</option>
                  <option>2026–28</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium">
                  Admission Category
                </label>
                <select
                  value={admissionCategory}
                  onChange={(e) => setAdmissionCategory(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-border-subtle bg-white px-3 text-sm"
                >
                  <option>General</option>
                  <option>SC</option>
                  <option>ST</option>
                  <option>OBC</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold">
              Step 4: Document Upload
            </h2>
            <p className="text-sm text-foreground/70">
              Upload scanned copies (PDF, JPG, PNG — max 5 MB each). Documents
              are stored privately and never exposed publicly.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Photograph",
                "Identity Document",
                "Academic Certificate",
              ].map((docType) => {
                const uploaded = documents.find((d) => d.type === docType);
                return (
                  <label
                    key={docType}
                    className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border-subtle bg-secondary/30 p-5 text-center cursor-pointer hover:bg-secondary/50"
                  >
                    <FileUp className="h-6 w-6 text-primary mb-2" />
                    <span className="text-sm font-medium">{docType}</span>
                    <span className="text-xs text-foreground/60 mt-1">
                      {uploaded ? `Selected: ${uploaded.name}` : "Click to select file"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFileAdd(docType, e.target.files)}
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl font-semibold">
              Step 5: Review &amp; Confirm
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 rounded-lg border border-border-subtle bg-secondary/30 p-5 text-sm">
              <div>
                <span className="text-xs text-foreground/60 block">Applicant</span>
                <span className="font-medium">{fullName}</span>
              </div>
              <div>
                <span className="text-xs text-foreground/60 block">Contact</span>
                <span className="font-medium">
                  {mobile} • {email}
                </span>
              </div>
              <div>
                <span className="text-xs text-foreground/60 block">
                  Qualification
                </span>
                <span className="font-medium">
                  {previousQualification} ({boardOrUniversity}, {marksPercentage})
                </span>
              </div>
              <div>
                <span className="text-xs text-foreground/60 block">
                  Selected Course
                </span>
                <span className="font-medium">
                  {selectedCourse?.name} ({preferredSession})
                </span>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1"
              />
              <span>
                I declare that the information provided above is accurate and
                consent to its review by {institution.name}.
              </span>
            </label>
          </div>
        )}

        {step === 5 && referenceNumber && (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
            <h2 className="font-serif text-3xl font-semibold text-foreground">
              Application Submitted
            </h2>
            <p className="text-sm text-foreground/75">
              Your application has been recorded. Save your reference number to
              track your status:
            </p>
            <div className="inline-block rounded-lg border border-border-subtle bg-secondary/60 px-6 py-3">
              <span className="text-xs uppercase tracking-widest text-foreground/60 block">
                Application Reference
              </span>
              <span className="font-mono text-2xl font-bold text-primary">
                {referenceNumber}
              </span>
            </div>
            <div className="pt-4 flex justify-center gap-3">
              <Link href={`/demo/${institution.slug}/track?ref=${referenceNumber}`}>
                <Button
                  style={{
                    backgroundColor: institution.theme.primaryColor,
                    color: "#ffffff",
                  }}
                >
                  <ShieldCheck className="h-4 w-4" /> Track Application Status
                </Button>
              </Link>
              <Link href={`/demo/${institution.slug}`}>
                <Button variant="outline">Return to Homepage</Button>
              </Link>
            </div>
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-md bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
            {error}
          </p>
        )}

        {step < 5 && (
          <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-5">
            <Button
              type="button"
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </Button>

            {step < 4 ? (
              <Button
                type="button"
                onClick={nextStep}
                style={{
                  backgroundColor: institution.theme.primaryColor,
                  color: "#ffffff",
                }}
              >
                Next Step <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                disabled={submitting}
                onClick={handleFinalSubmit}
                style={{
                  backgroundColor: institution.theme.primaryColor,
                  color: "#ffffff",
                }}
              >
                {submitting ? "Submitting..." : "Submit Final Application"}
              </Button>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
