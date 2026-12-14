import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import {
  getCourseBySlug,
  getCoursesByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/tenant/enquiry-form";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string; courseSlug: string }>;
}) {
  const { slug, courseSlug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const course = getCourseBySlug(institution.id, courseSlug);
  if (!course) notFound();

  const allCourses = getCoursesByInstitution(institution.id);
  const base = `/demo/${institution.slug}`;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`${base}/courses`}
          className="inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-primary mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Courses
        </Link>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline">{course.category}</Badge>
                <Badge
                  variant={
                    course.admissionStatus === "Open" ? "success" : "warning"
                  }
                >
                  Admissions {course.admissionStatus}
                </Badge>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
                {course.name}
              </h1>
              <p className="mt-4 text-base text-foreground/75 leading-relaxed">
                {course.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 rounded-lg border border-border-subtle bg-secondary/40 p-5 text-sm">
              <div>
                <span className="block text-xs text-foreground/60">Duration</span>
                <span className="font-semibold">{course.duration}</span>
              </div>
              <div>
                <span className="block text-xs text-foreground/60">
                  Eligibility
                </span>
                <span className="font-semibold">{course.eligibility}</span>
              </div>
              {course.intakeCapacity && (
                <div>
                  <span className="block text-xs text-foreground/60">
                    Demo Intake
                  </span>
                  <span className="font-semibold">
                    {course.intakeCapacity} Seats
                  </span>
                </div>
              )}
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Curriculum Highlights
              </h2>
              <ul className="space-y-2.5">
                {course.curriculumHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Career Prospects
              </h2>
              <ul className="space-y-2.5">
                {course.careerProspects.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link href={`${base}/admissions/apply`}>
                <Button
                  size="lg"
                  style={{
                    backgroundColor: institution.theme.primaryColor,
                    color: "#ffffff",
                  }}
                >
                  Apply Online for {course.name}
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="p-6 sticky top-24">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                Enquire About This Course
              </h3>
              <p className="text-xs text-foreground/65 mb-5">
                Have questions about eligibility or admission dates? Send an
                enquiry directly to our admission desk.
              </p>
              <EnquiryForm
                institutionId={institution.id}
                courses={allCourses}
                defaultCourseId={course.id}
                primaryColor={institution.theme.primaryColor}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
