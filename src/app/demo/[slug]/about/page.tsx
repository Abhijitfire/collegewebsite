import { notFound } from "next/navigation";
import { getInstitutionBySlug } from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Badge variant="accent" className="mb-3">
            About Institution • Est. {institution.establishedYear}
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            {institution.name}
          </h1>
          <p className="mt-4 text-lg text-foreground/75 leading-relaxed">
            {institution.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 bg-secondary/40">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              Our Mission
            </h2>
            <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
              {institution.mission}
            </p>
          </Card>
          <Card className="p-6 bg-secondary/40">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              Our Vision
            </h2>
            <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
              {institution.vision}
            </p>
          </Card>
        </div>

        <Card className="p-8 bg-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Principal&apos;s Message
          </p>
          <blockquote className="mt-4 font-serif text-xl italic text-foreground/90 leading-relaxed">
            &ldquo;{institution.principalMessage}&rdquo;
          </blockquote>
          <div className="mt-6 border-t border-border-subtle pt-4">
            <p className="font-semibold text-foreground">
              {institution.principalName}
            </p>
            <p className="text-sm text-foreground/65">
              {institution.principalTitle}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
