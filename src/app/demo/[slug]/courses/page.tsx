import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  getCoursesByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const courses = getCoursesByInstitution(institution.id);
  const base = `/demo/${institution.slug}`;

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <Badge variant="accent" className="mb-3">
            Academic Programmes
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Courses Offered
          </h1>
          <p className="mt-3 text-foreground/75">
            Explore our academic programmes, duration, eligibility criteria, and
            online admission availability.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.id} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="outline">{course.category}</Badge>
                  <Badge
                    variant={
                      course.admissionStatus === "Open" ? "success" : "warning"
                    }
                  >
                    Admissions {course.admissionStatus}
                  </Badge>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {course.name}
                </h2>
                <p className="mt-2 text-sm text-foreground/75">
                  {course.description}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 rounded-md bg-secondary/50 p-3 text-xs">
                  <div>
                    <span className="block text-foreground/55">Duration</span>
                    <span className="font-medium">{course.duration}</span>
                  </div>
                  <div>
                    <span className="block text-foreground/55">Eligibility</span>
                    <span className="font-medium">{course.eligibility}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <Link href={`${base}/courses/${course.slug}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    View Details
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
                    Apply Now <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
