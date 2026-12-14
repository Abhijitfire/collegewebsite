"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Course } from "@/types/tenant";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

interface EnquiryFormProps {
  institutionId: string;
  courses: Course[];
  defaultCourseId?: string;
  primaryColor?: string;
}

export function EnquiryForm({
  institutionId,
  courses,
  defaultCourseId = "",
  primaryColor,
}: EnquiryFormProps) {
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [courseId, setCourseId] = useState(
    defaultCourseId || courses[0]?.id || ""
  );
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const selectedCourse = courses.find((c) => c.id === courseId);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          institutionId,
          studentName,
          phone,
          email,
          courseId,
          courseName: selectedCourse?.name || "General Enquiry",
          message,
          consent,
          website: websiteHoneypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit enquiry.");
      }

      setSubmitted(true);
      setStudentName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please retry."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700 mb-3" />
        <h4 className="font-serif text-lg font-semibold text-foreground">
          Enquiry Received
        </h4>
        <p className="mt-1 text-sm text-foreground/75">
          Thank you for reaching out. Our admission desk will contact you
          shortly.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => setSubmitted(false)}
        >
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot field for basic anti-bot protection */}
      <input
        type="text"
        name="website"
        value={websiteHoneypot}
        onChange={(e) => setWebsiteHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground/80">
            Student Full Name *
          </label>
          <Input
            required
            placeholder="e.g., Ananya Roy"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground/80">
            Mobile Number *
          </label>
          <Input
            required
            type="tel"
            placeholder="+91 98000 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground/80">
            Email Address *
          </label>
          <Input
            required
            type="email"
            placeholder="student@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground/80">
            Interested Course *
          </label>
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="flex h-10 w-full rounded-md border border-border-subtle bg-white px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-foreground/80">
          Your Message / Question
        </label>
        <Textarea
          placeholder="Ask about eligibility, hostel facilities, or admission dates..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-foreground/75 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 rounded border-border-subtle"
        />
        <span>
          I consent to receive admission-related communication from this
          institution.
        </span>
      </label>

      {error && (
        <p className="rounded-md bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className="w-full"
        style={
          primaryColor
            ? { backgroundColor: primaryColor, color: "#ffffff" }
            : undefined
        }
      >
        {submitting ? "Submitting..." : "Submit Admission Enquiry"}
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
