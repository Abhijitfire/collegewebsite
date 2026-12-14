import { notFound } from "next/navigation";
import {
  getFacultyByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default async function FacultyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const faculty = getFacultyByInstitution(institution.id);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <Badge variant="accent" className="mb-3">
            Academic Team
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Faculty Directory
          </h1>
          <p className="mt-3 text-foreground/75">
            Meet the dedicated educators and academic leaders at{" "}
            {institution.name}.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((member) => (
            <Card key={member.id} className="p-6 flex flex-col items-center text-center">
              <img
                src={member.imageUrl}
                alt={member.name}
                className="h-24 w-24 rounded-full object-cover border border-border-subtle mb-4"
              />
              <h2 className="font-serif text-xl font-semibold text-foreground">
                {member.name}
              </h2>
              <p className="text-sm font-medium text-primary mt-1">
                {member.designation}
              </p>
              <p className="text-xs text-foreground/65 mt-1">
                {member.department}
              </p>
              <div className="mt-4 pt-4 border-t border-border-subtle w-full text-xs text-foreground/75 space-y-1">
                <p>{member.qualifications}</p>
                <p>Experience: {member.experience}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
