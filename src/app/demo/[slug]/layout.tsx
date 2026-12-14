import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getInstitutionBySlug } from "@/lib/tenant-store";
import { TenantNavbar } from "@/components/tenant/tenant-navbar";
import { TenantFooter } from "@/components/tenant/tenant-footer";

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);

  if (!institution) {
    notFound();
  }

  const themeStyle = {
    "--tenant-primary": institution.theme.primaryColor,
    "--tenant-secondary": institution.theme.secondaryColor,
    "--tenant-accent": institution.theme.accentColor,
    "--foreground": institution.theme.textColor,
  } as CSSProperties;

  return (
    <div style={themeStyle} className="min-h-screen flex flex-col bg-background">
      <TenantNavbar institution={institution} />
      <main className="flex-1">{children}</main>
      <TenantFooter institution={institution} />
    </div>
  );
}
