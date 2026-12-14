import type { MetadataRoute } from "next";
import { getAllDemoInstitutions } from "@/lib/tenant-store";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const institutions = getAllDemoInstitutions();

  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date() },
  ];

  for (const inst of institutions) {
    const base = `${baseUrl}/demo/${inst.slug}`;
    routes.push(
      { url: base, lastModified: new Date() },
      { url: `${base}/about`, lastModified: new Date() },
      { url: `${base}/courses`, lastModified: new Date() },
      { url: `${base}/admissions`, lastModified: new Date() },
      { url: `${base}/facilities`, lastModified: new Date() },
      { url: `${base}/faculty`, lastModified: new Date() },
      { url: `${base}/notices`, lastModified: new Date() },
      { url: `${base}/gallery`, lastModified: new Date() },
      { url: `${base}/contact`, lastModified: new Date() }
    );
  }

  return routes;
}
