import { notFound } from "next/navigation";
import {
  getGalleryByInstitution,
  getInstitutionBySlug,
} from "@/lib/tenant-store";
import { Badge } from "@/components/ui/badge";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const gallery = getGalleryByInstitution(institution.id);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <Badge variant="accent" className="mb-3">
            Campus Life
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Photo Gallery
          </h1>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-lg border border-border-subtle bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <p className="font-medium text-sm text-foreground">
                  {item.title}
                </p>
                <Badge variant="outline">{item.category}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
