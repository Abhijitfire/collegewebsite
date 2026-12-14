import { notFound } from "next/navigation";
import {
  getFacilitiesByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export default async function FacilitiesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const facilities = getFacilitiesByInstitution(institution.id);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <Badge variant="accent" className="mb-3">
            Campus Infrastructure
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Facilities &amp; Learning Spaces
          </h1>
          <p className="mt-3 text-foreground/75">
            Approved campus facilities configured for {institution.name}.
          </p>
        </div>

        {facilities.length === 0 ? (
          <EmptyState
            title="No Facilities Published"
            description="Facilities will appear here once approved by the institution administrator."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((fac) => (
              <Card key={fac.id} className="overflow-hidden">
                <div className="aspect-[16/10] w-full bg-secondary overflow-hidden">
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
                  <h2 className="font-serif text-xl font-semibold text-foreground">
                    {fac.name}
                  </h2>
                  <p className="mt-2 text-sm text-foreground/75">
                    {fac.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
