import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Search } from "lucide-react";
import { getInstitutionBySlug } from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default async function AdmissionsOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const base = `/demo/${institution.slug}`;

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Badge variant="accent" className="mb-3">
            Admissions 2026–27
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Online Admission Portal
          </h1>
          <p className="mt-3 text-lg text-foreground/75">
            Apply online in minutes, upload your academic documents securely,
            and track your application status with your reference number.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href={`${base}/admissions/apply`}>
              <Button
                size="lg"
                style={{
                  backgroundColor: institution.theme.primaryColor,
                  color: "#ffffff",
                }}
              >
                Start Online Application <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href={`${base}/track`}>
              <Button size="lg" variant="outline">
                <Search className="h-4 w-4" /> Track Existing Application
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              Application Process
            </h2>
            <ol className="space-y-3 text-sm text-foreground/80">
              <li>1. Fill in personal &amp; contact information</li>
              <li>2. Enter previous academic qualification &amp; marks</li>
              <li>3. Select your preferred course &amp; academic session</li>
              <li>4. Upload photograph, ID proof, and marksheets</li>
              <li>5. Review details and submit to receive your Reference ID</li>
            </ol>
          </Card>

          <Card className="p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              Required Documents
            </h2>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              {[
                "Recent passport-size photograph",
                "Government-issued identity document (Aadhaar / Voter ID)",
                "10th & 12th / Graduation marksheets",
                "Transfer or Migration certificate (if applicable)",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="p-6 bg-secondary/40">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h3 className="font-serif text-lg font-semibold text-foreground">
                Privacy &amp; Document Security
              </h3>
              <p className="mt-1 text-sm text-foreground/75">
                Uploaded documents are stored privately and are never publicly
                accessible. Public application tracking only displays your
                reference number, course, and review status.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
