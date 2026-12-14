"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { Institution } from "@/types/tenant";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TenantNavbarProps {
  institution: Institution;
}

export function TenantNavbar({ institution }: TenantNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const base = `/demo/${institution.slug}`;

  const navLinks = [
    { label: "Home", href: base },
    { label: "About", href: `${base}/about` },
    { label: "Courses", href: `${base}/courses` },
    { label: "Admissions", href: `${base}/admissions` },
    { label: "Facilities", href: `${base}/facilities` },
    { label: "Faculty", href: `${base}/faculty` },
    { label: "Notices", href: `${base}/notices` },
    { label: "Gallery", href: `${base}/gallery` },
    { label: "Contact", href: `${base}/contact` },
  ];

  return (
    <div className="w-full">
      {/* Demo Preview Banner */}
      <div className="bg-foreground text-white text-center px-4 py-1.5 text-xs font-medium tracking-wide">
        {institution.demoLabel} •{" "}
        <Link href="/" className="underline hover:text-accent">
          Switch Demo
        </Link>{" "}
        •{" "}
        <Link href={`${base}/admin`} className="underline hover:text-accent">
          Admin Dashboard
        </Link>
      </div>

      {/* Announcement Bar */}
      <div
        className="px-4 py-2 text-center text-xs sm:text-sm font-medium text-white"
        style={{ backgroundColor: institution.theme.primaryColor }}
      >
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{institution.announcementBar}</span>
          <div className="hidden md:flex items-center gap-4 text-xs opacity-90">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5" /> {institution.phone}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3.5 w-3.5" /> {institution.email}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href={base} className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-md text-white font-serif font-bold text-lg shadow-sm"
              style={{ backgroundColor: institution.theme.primaryColor }}
            >
              {institution.logoText}
            </div>
            <div>
              <p className="font-serif text-base sm:text-lg font-semibold leading-tight text-foreground">
                {institution.name}
              </p>
              <p className="text-xs text-foreground/60">{institution.location}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === base
                  ? pathname === base
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-2.5 py-1.5 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-secondary text-primary font-semibold"
                      : "text-foreground/75 hover:text-foreground hover:bg-secondary/60"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <Link href={`${base}/track`}>
              <Button variant="outline" size="sm">
                Track Status
              </Button>
            </Link>
            <Link href={`${base}/admissions/apply`}>
              <Button
                size="sm"
                style={{
                  backgroundColor: institution.theme.primaryColor,
                  color: "#ffffff",
                }}
              >
                Apply Now
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden rounded-md p-2 text-foreground hover:bg-secondary"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border-subtle bg-white px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-foreground/85 hover:bg-secondary"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-border-subtle flex flex-col gap-2">
              <Link
                href={`${base}/track`}
                onClick={() => setMobileOpen(false)}
              >
                <Button variant="outline" className="w-full">
                  Track Application Status
                </Button>
              </Link>
              <Link
                href={`${base}/admissions/apply`}
                onClick={() => setMobileOpen(false)}
              >
                <Button
                  className="w-full"
                  style={{
                    backgroundColor: institution.theme.primaryColor,
                    color: "#ffffff",
                  }}
                >
                  Apply for Admission
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
