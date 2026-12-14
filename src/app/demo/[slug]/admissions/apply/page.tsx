import { notFound } from "next/navigation";
import {
  getCoursesByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { ApplicationWizard } from "@/components/tenant/application-wizard";

export default async function ApplyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const courses = getCoursesByInstitution(institution.id);

  return (
    <div className="py-12 sm:py-16 bg-secondary/25">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Badge variant="accent" className="mb-2">
            Online Admission Form
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            Apply to {institution.name}
          </h1>
        </div>
        <ApplicationWizard institution={institution} courses={courses} />
      </div>
    </div>
  );
}
