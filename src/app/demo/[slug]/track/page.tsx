import { notFound } from "next/navigation";
import { getInstitutionBySlug } from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { ApplicationTracker } from "@/components/tenant/application-tracker";

export default async function TrackPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ ref?: string }>;
}) {
  const { slug } = await params;
  const { ref } = await searchParams;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Badge variant="accent" className="mb-2">
            Applicant Self-Service
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
            Track Your Application
          </h1>
          <p className="mt-2 text-foreground/75">
            Enter your {institution.shortName} application reference number to
            check your current review status.
          </p>
        </div>

        <ApplicationTracker
          institutionId={institution.id}
          initialRef={ref || ""}
          primaryColor={institution.theme.primaryColor}
        />
      </div>
    </div>
  );
}
