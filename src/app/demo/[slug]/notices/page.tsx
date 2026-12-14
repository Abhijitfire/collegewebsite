import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import {
  getInstitutionBySlug,
  getNoticesByInstitution,
} from "@/lib/tenant-store";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default async function NoticesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const notices = getNoticesByInstitution(institution.id);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <Badge variant="accent" className="mb-3">
            Official Circulars
          </Badge>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Notices &amp; Announcements
          </h1>
        </div>

        <div className="space-y-4">
          {notices.map((notice) => (
            <Card key={notice.id} className="p-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-foreground/60 mb-2">
                <Badge variant="outline">{notice.category}</Badge>
                {notice.isPinned && <Badge variant="accent">Pinned</Badge>}
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDate(notice.publishedAt)}
                </span>
              </div>
              <h2 className="font-serif text-xl font-semibold text-foreground">
                {notice.title}
              </h2>
              <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
                {notice.summary}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
