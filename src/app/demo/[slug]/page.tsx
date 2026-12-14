import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  HeartPulse,
  Laptop,
  Monitor,
  Presentation,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import {
  getCoursesByInstitution,
  getFacilitiesByInstitution,
  getFacultyByInstitution,
  getGalleryByInstitution,
  getInstitutionBySlug,
  getNoticesByInstitution,
} from "@/lib/tenant-store";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EnquiryForm } from "@/components/tenant/enquiry-form";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  HeartPulse,
  BookOpen,
  ShieldCheck,
  Presentation,
  GraduationCap,
  Laptop,
  FileCheck,
  Building2,
  Monitor,
  Users,
  Sparkles,
};

export default async function InstitutionHomePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const base = `/demo/${institution.slug}`;
  const courses = getCoursesByInstitution(institution.id);
  const facilities = getFacilitiesByInstitution(institution.id);
  const faculty = getFacultyByInstitution(institution.id);
  const notices = getNoticesByInstitution(institution.id);
  const gallery = getGalleryByInstitution(institution.id);

  return (
    <div>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-secondary/50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7 animate-fade-up">
            <Badge variant="accent" className="mb-4">
              Est. {institution.establishedYear} • {institution.location}
            </Badge>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] leading-[1.12]">
              {institution.heroHeadline}
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-foreground/75 leading-relaxed">
              {institution.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`${base}/admissions/apply`}>
                <Button
                  size="lg"
                  style={{
                    backgroundColor: institution.theme.primaryColor,
                    color: "#ffffff",
                  }}
                >
                  Apply for Admission
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href={`${base}/courses`}>
                <Button size="lg" variant="outline" className="bg-white">
                  Explore Courses
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border-subtle bg-white shadow-md">
              <img
                src={institution.heroImage}
                alt={`${institution.name} campus`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institution Introduction & Principal's Note */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              About the Institution
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
              {institution.name}
            </h2>
            <p className="mt-4 text-foreground/75 leading-relaxed">
              {institution.description}
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="rounded-lg border border-border-subtle bg-secondary/40 p-5">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm text-foreground/75">
                  {institution.mission}
                </p>
              </div>
              <div className="rounded-lg border border-border-subtle bg-secondary/40 p-5">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm text-foreground/75">
                  {institution.vision}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-border-subtle bg-secondary/60 p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Principal&apos;s Message
              </p>
              <blockquote className="mt-4 font-serif text-lg italic text-foreground/90 leading-relaxed">
                &ldquo;{institution.principalMessage}&rdquo;
              </blockquote>
              <div className="mt-6 border-t border-border-subtle pt-4">
                <p className="font-semibold text-sm text-foreground">
                  {institution.principalName}
                </p>
                <p className="text-xs text-foreground/65">
                  {institution.principalTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Courses */}
      <section className="border-b border-border-subtle bg-secondary/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Academic Programmes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
                Featured Courses
              </h2>
            </div>
            <Link
              href={`${base}/courses`}
              className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              View All Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <Card
                key={course.id}
                className="flex flex-col justify-between p-6 hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="outline">{course.category}</Badge>
                    <Badge
                      variant={
                        course.admissionStatus === "Open"
                          ? "success"
                          : "warning"
                      }
                    >
                      Admissions {course.admissionStatus}
                    </Badge>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    {course.name}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/75">
                    {course.description}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-md bg-secondary/50 p-3 text-xs">
                    <div>
                      <span className="block text-foreground/55">Duration</span>
                      <span className="font-medium text-foreground">
                        {course.duration}
                      </span>
                    </div>
                    <div>
                      <span className="block text-foreground/55">
                        Eligibility
                      </span>
                      <span className="font-medium text-foreground">
                        {course.eligibility}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Link href={`${base}/courses/${course.slug}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      Course Details
                    </Button>
                  </Link>
                  <Link href={`${base}/admissions/apply`} className="flex-1">
                    <Button
                      className="w-full"
                      style={{
                        backgroundColor: institution.theme.primaryColor,
                        color: "#ffffff",
                      }}
                    >
                      Apply Now
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose This Institution */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Institutional Strengths
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
              Why Choose {institution.shortName}
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {institution.highlights.map((item) => {
              const Icon = ICON_MAP[item.icon] || CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-border-subtle p-6 bg-secondary/20"
                >
                  <div
                    className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md text-white"
                    style={{ backgroundColor: institution.theme.primaryColor }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/70">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Facilities & Faculty Preview */}
      <section className="border-b border-border-subtle bg-secondary/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Campus Infrastructure
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
                Academic Facilities
              </h2>
            </div>
            <Link
              href={`${base}/facilities`}
              className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              All Facilities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {facilities.slice(0, 3).map((fac) => (
              <Card key={fac.id} className="overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-secondary">
                  <img
                    src={fac.imageUrl}
                    alt={fac.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardContent className="p-5">
                  <Badge variant="outline" className="mb-2">
                    {fac.category}
                  </Badge>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {fac.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-foreground/70">
                    {fac.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Faculty */}
          <div className="mt-16 flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Academic Leadership
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
                Experienced Faculty
              </h2>
            </div>
            <Link
              href={`${base}/faculty`}
              className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              Faculty Directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((member) => (
              <Card key={member.id} className="flex items-center gap-4 p-4">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="h-16 w-16 rounded-full object-cover border border-border-subtle shrink-0"
                />
                <div>
                  <h3 className="font-serif text-base font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-primary">
                    {member.designation}
                  </p>
                  <p className="text-xs text-foreground/65 mt-0.5">
                    {member.department} • {member.experience}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Notices & Gallery Preview */}
      <section className="border-b border-border-subtle bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Latest Notices
              </h2>
              <Link
                href={`${base}/notices`}
                className="text-sm font-medium text-primary hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className="rounded-lg border border-border-subtle p-4 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-foreground/60 mb-1.5">
                    <Badge variant="outline">{notice.category}</Badge>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(notice.publishedAt)}
                    </span>
                  </div>
                  <h3 className="font-medium text-foreground">
                    {notice.title}
                  </h3>
                  <p className="mt-1 text-sm text-foreground/70">
                    {notice.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Campus Gallery
              </h2>
              <Link
                href={`${base}/gallery`}
                className="text-sm font-medium text-primary hover:underline"
              >
                Open Gallery
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {gallery.slice(0, 4).map((img) => (
                <div
                  key={img.id}
                  className="aspect-[4/3] overflow-hidden rounded-lg border border-border-subtle"
                >
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQs & Admission Enquiry */}
      <section className="bg-secondary/40 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Common Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {institution.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-lg border border-border-subtle bg-white p-5"
                >
                  <h3 className="font-medium text-foreground">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/70">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Admission Desk
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground mb-2">
                Request Course Information
              </h2>
              <p className="text-sm text-foreground/70 mb-6">
                Submit an enquiry and our admission team will reach out with
                eligibility and fee details.
              </p>
              <EnquiryForm
                institutionId={institution.id}
                courses={courses}
                primaryColor={institution.theme.primaryColor}
              />
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
