import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { getAllDemoInstitutions } from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CampusConnectHomePage() {
  const institutions = getAllDemoInstitutions();

  const templateIcons = {
    nursing: Stethoscope,
    teacher_training: GraduationCap,
    general: Building2,
  };

  const templateLabels = {
    nursing: "Template A — Nursing Institute",
    teacher_training: "Template B — Teacher Training College",
    general: "Template C — General & Vocational College",
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory/40">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white font-serif font-bold text-lg">
              C
            </div>
            <div>
              <span className="font-serif text-xl font-semibold text-foreground">
                CampusConnect
              </span>
              <span className="ml-2 hidden sm:inline-block text-xs text-foreground/60 border-l border-border-subtle pl-2">
                Multi-Tenant Education Platform
              </span>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="#demos"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Live Demos
            </Link>
            <Link
              href="#capabilities"
              className="hidden sm:inline-block text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Capabilities
            </Link>
            <Link href="/demo/north-bengal-nursing/admin">
              <Button size="sm" variant="outline">
                <LayoutDashboard className="h-4 w-4" />
                Admin Demo
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative border-b border-border-subtle bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="accent" className="mb-4">
              Commercial SaaS Product Preview
            </Badge>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.12]">
              Every Institution. One Connected Digital Experience.
            </h1>
            <p className="mt-6 text-lg text-foreground/75 leading-relaxed">
              CampusConnect is a multi-tenant college website, enquiry
              management, and digital admission platform built for private
              colleges, nursing institutes, B.Ed., and D.El.Ed. institutions
              across North Bengal and India.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#demos">
                <Button size="lg" variant="primary">
                  Explore Live Institution Demos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/demo/north-bengal-nursing/admissions/apply">
                <Button size="lg" variant="outline">
                  Try Online Admission Flow
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Demo Institutions */}
      <section id="demos" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Multi-Tenant Architecture
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Three Independently Branded Demo Institutions
            </h2>
            <p className="mt-3 text-foreground/70">
              Each institution runs on the same reusable codebase with isolated
              tenant data, custom theme tokens, and dedicated admin dashboards.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {institutions.map((inst) => {
              const Icon = templateIcons[inst.templateType];
              return (
                <Card
                  key={inst.id}
                  className="flex flex-col overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div
                    className="h-2 w-full"
                    style={{ backgroundColor: inst.theme.primaryColor }}
                  />
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white"
                        style={{ backgroundColor: inst.theme.primaryColor }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <Badge variant="outline">
                        {templateLabels[inst.templateType]}
                      </Badge>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {inst.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-foreground/55">
                      {inst.location} • Demo Preview
                    </p>
                    <p className="mt-3 text-sm text-foreground/75 flex-1">
                      {inst.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-border-subtle flex flex-col gap-2.5">
                      <Link href={`/demo/${inst.slug}`} className="w-full">
                        <Button
                          className="w-full justify-between"
                          style={{
                            backgroundColor: inst.theme.primaryColor,
                            color: "#ffffff",
                          }}
                        >
                          View Public Website
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link
                        href={`/demo/${inst.slug}/admin`}
                        className="w-full"
                      >
                        <Button
                          variant="outline"
                          className="w-full justify-between"
                        >
                          Open Admin Dashboard
                          <LayoutDashboard className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        id="capabilities"
        className="border-t border-border-subtle bg-white py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Core Platform Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground">
              Built for Real Institutional Workflows
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileCheck,
                title: "6-Step Online Admissions",
                desc: "Personal, academic, course selection, document upload, review, and instant reference number generation.",
              },
              {
                icon: ShieldCheck,
                title: "Tenant-Isolated Security",
                desc: "PostgreSQL Row Level Security (RLS) and server-side role authorization keep every college's data strictly isolated.",
              },
              {
                icon: CheckCircle2,
                title: "Enquiry & Status Tracking",
                desc: "Capture course enquiries, manage follow-ups, and let students track application status without exposing private data.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border-subtle bg-ivory/30 p-6"
              >
                <item.icon className="h-6 w-6 text-primary mb-3" />
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-border-subtle bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-foreground/60">
          <p>
            CampusConnect — Multi-Tenant College Website &amp; Digital Admission
            Platform
          </p>
          <p>All demo institutions contain fictional preview data.</p>
        </div>
      </footer>
    </div>
  );
}
