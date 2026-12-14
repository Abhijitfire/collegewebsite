import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  getCoursesByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/tenant/enquiry-form";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const courses = getCoursesByInstitution(institution.id);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <Badge variant="accent" className="mb-3">
            Get in Touch
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Contact &amp; Admission Desk
          </h1>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm">Campus Address</h3>
                  <p className="text-sm text-foreground/75">
                    {institution.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm">Phone</h3>
                  <p className="text-sm text-foreground/75">
                    {institution.phone}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm">Email</h3>
                  <p className="text-sm text-foreground/75">
                    {institution.email}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm">Office Timings</h3>
                  <p className="text-sm text-foreground/75">
                    {institution.officeHours}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">
                Send an Enquiry
              </h2>
              <p className="text-sm text-foreground/70 mb-6">
                Fill out the form below and our team will respond during office
                hours.
              </p>
              <EnquiryForm
                institutionId={institution.id}
                courses={courses}
                primaryColor={institution.theme.primaryColor}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
