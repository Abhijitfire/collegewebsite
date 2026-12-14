import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Institution } from "@/types/tenant";

export function TenantFooter({ institution }: { institution: Institution }) {
  const base = `/demo/${institution.slug}`;

  return (
    <footer className="mt-auto border-t border-border-subtle bg-foreground text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-md text-white font-serif font-bold"
                style={{ backgroundColor: institution.theme.primaryColor }}
              >
                {institution.logoText}
              </div>
              <span className="font-serif text-lg font-semibold text-white">
                {institution.name}
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              {institution.tagline}. {institution.demoLabel}.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link href={`${base}/about`} className="hover:text-white">
                  About Institution
                </Link>
              </li>
              <li>
                <Link href={`${base}/courses`} className="hover:text-white">
                  Academic Courses
                </Link>
              </li>
              <li>
                <Link href={`${base}/facilities`} className="hover:text-white">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link href={`${base}/faculty`} className="hover:text-white">
                  Faculty Directory
                </Link>
              </li>
              <li>
                <Link href={`${base}/notices`} className="hover:text-white">
                  Notices &amp; Announcements
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Admissions
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link href={`${base}/admissions`} className="hover:text-white">
                  Admission Overview
                </Link>
              </li>
              <li>
                <Link
                  href={`${base}/admissions/apply`}
                  className="hover:text-white"
                >
                  Online Application Form
                </Link>
              </li>
              <li>
                <Link href={`${base}/track`} className="hover:text-white">
                  Track Application Status
                </Link>
              </li>
              <li>
                <Link href={`${base}/contact`} className="hover:text-white">
                  Admission Enquiry
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Contact &amp; Office Hours
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                <span>{institution.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>{institution.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>{institution.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-accent" />
                <span>{institution.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {institution.name} (Demo). Powered by{" "}
            <Link href="/" className="text-white underline">
              CampusConnect
            </Link>
            .
          </p>
          <p>{institution.demoLabel}</p>
        </div>
      </div>
    </footer>
  );
}
