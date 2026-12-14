"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  BookOpen,
  ClipboardList,
  Download,
  FileText,
  History,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ExternalLink,
} from "lucide-react";
import {
  Application,
  ApplicationStatus,
  AuditLog,
  Course,
  Enquiry,
  EnquiryStatus,
  Institution,
  Notice,
} from "@/types/tenant";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface AdminDashboardProps {
  institution: Institution;
  initialEnquiries: Enquiry[];
  initialApplications: Application[];
  initialAuditLogs: AuditLog[];
  courses: Course[];
  notices: Notice[];
}

type TabKey =
  | "overview"
  | "admissions"
  | "enquiries"
  | "courses"
  | "notices"
  | "audit"
  | "settings";

const APP_STATUSES: ApplicationStatus[] = [
  "Submitted",
  "Under Review",
  "Documents Required",
  "Shortlisted",
  "Approved",
  "Rejected",
  "Withdrawn",
];

const ENQ_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Follow-up Required",
  "Converted",
  "Closed",
];

export function AdminDashboard({
  institution,
  initialEnquiries,
  initialApplications,
  initialAuditLogs,
  courses,
  notices,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [applications, setApplications] =
    useState<Application[]>(initialApplications);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [searchQuery, setSearchQuery] = useState("");

  // Derived real metrics from records
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const totalApplications = applications.length;
  const pendingApplications = applications.filter((a) =>
    ["Submitted", "Under Review", "Documents Required"].includes(a.status)
  ).length;
  const approvedApplications = applications.filter(
    (a) => a.status === "Approved"
  ).length;

  const statusChartData = APP_STATUSES.map((st) => ({
    name: st,
    count: applications.filter((a) => a.status === st).length,
  }));

  async function handleApplicationStatusChange(
    applicationId: string,
    newStatus: ApplicationStatus
  ) {
    const res = await fetch("/api/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        institutionId: institution.id,
        applicationId,
        status: newStatus,
        actorName: "Institution Admin (Demo)",
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setApplications((prev) =>
        prev.map((a) => (a.id === applicationId ? data.application : a))
      );
      setAuditLogs((prev) => [
        {
          id: `aud-${Date.now()}`,
          institutionId: institution.id,
          actorName: "Institution Admin (Demo)",
          actorRole: "institution_admin",
          action: "STATUS_UPDATE",
          entityType: "application",
          entityId: data.application.referenceNumber,
          details: `Updated status to ${newStatus}`,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    }
  }

  async function handleEnquiryStatusChange(
    enquiryId: string,
    newStatus: EnquiryStatus
  ) {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        institutionId: institution.id,
        enquiryId,
        status: newStatus,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiryId ? data.enquiry : e))
      );
    }
  }

  function exportEnquiriesCsv() {
    const headers = ["Name", "Phone", "Email", "Course", "Status", "Date"];
    const rows = enquiries.map((e) => [
      e.studentName,
      e.phone,
      e.email,
      e.courseName,
      e.status,
      e.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${institution.slug}-enquiries.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const navItems: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "admissions", label: "Admissions", icon: ClipboardList },
    { key: "enquiries", label: "Enquiries", icon: MessageSquare },
    { key: "courses", label: "Courses", icon: BookOpen },
    { key: "notices", label: "Notices", icon: FileText },
    { key: "audit", label: "Audit Logs", icon: History },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  const filteredApplications = applications.filter(
    (a) =>
      a.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEnquiries = enquiries.filter(
    (e) =>
      e.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-[80vh] bg-secondary/30 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Admin Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="accent">DEMO DATA</Badge>
              <span className="text-xs text-foreground/60">
                Tenant: {institution.shortName}
              </span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-foreground">
              {institution.name} — Admin Console
            </h1>
          </div>
          <Link href={`/demo/${institution.slug}`}>
            <Button variant="outline" size="sm">
              View Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`flex w-full items-center gap-3 rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "text-foreground/75 hover:bg-white hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {activeTab === "overview" && (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { label: "Total Enquiries", value: totalEnquiries },
                    { label: "New Enquiries", value: newEnquiries },
                    { label: "Total Applications", value: totalApplications },
                    { label: "Pending Review", value: pendingApplications },
                    { label: "Approved", value: approvedApplications },
                  ].map((kpi) => (
                    <Card key={kpi.label} className="p-4">
                      <span className="text-xs text-foreground/60 block">
                        {kpi.label}
                      </span>
                      <span className="mt-1 block font-serif text-2xl font-bold text-foreground">
                        {kpi.value}
                      </span>
                    </Card>
                  ))}
                </div>

                <Card className="p-6">
                  <h2 className="font-serif text-lg font-semibold mb-4">
                    Applications by Status
                  </h2>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={statusChartData}>
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar
                          dataKey="count"
                          fill={institution.theme.primaryColor}
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </>
            )}

            {activeTab === "admissions" && (
              <Card className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-serif text-xl font-semibold">
                    Admission Applications
                  </h2>
                  <Input
                    placeholder="Search by name or reference..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="sm:w-64"
                  />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-border-subtle text-xs text-foreground/60">
                      <tr>
                        <th className="py-2.5 pr-4">Reference</th>
                        <th className="py-2.5 pr-4">Applicant</th>
                        <th className="py-2.5 pr-4">Course</th>
                        <th className="py-2.5 pr-4">Submitted</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {filteredApplications.map((app) => (
                        <tr key={app.id}>
                          <td className="py-3 pr-4 font-mono text-xs font-semibold">
                            {app.referenceNumber}
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-medium">{app.fullName}</p>
                            <p className="text-xs text-foreground/60">
                              {app.marksPercentage} • {app.boardOrUniversity}
                            </p>
                          </td>
                          <td className="py-3 pr-4 text-xs">{app.courseName}</td>
                          <td className="py-3 pr-4 text-xs text-foreground/65">
                            {formatDate(app.submittedAt)}
                          </td>
                          <td className="py-3">
                            <select
                              value={app.status}
                              onChange={(e) =>
                                handleApplicationStatusChange(
                                  app.id,
                                  e.target.value as ApplicationStatus
                                )
                              }
                              className="rounded-md border border-border-subtle bg-white px-2.5 py-1 text-xs"
                            >
                              {APP_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {activeTab === "enquiries" && (
              <Card className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-serif text-xl font-semibold">
                    Student Enquiries
                  </h2>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Search enquiries..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="sm:w-56"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={exportEnquiriesCsv}
                    >
                      <Download className="h-4 w-4" /> Export CSV
                    </Button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-border-subtle text-xs text-foreground/60">
                      <tr>
                        <th className="py-2.5 pr-4">Student</th>
                        <th className="py-2.5 pr-4">Contact</th>
                        <th className="py-2.5 pr-4">Course</th>
                        <th className="py-2.5 pr-4">Date</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {filteredEnquiries.map((enq) => (
                        <tr key={enq.id}>
                          <td className="py-3 pr-4 font-medium">
                            {enq.studentName}
                          </td>
                          <td className="py-3 pr-4 text-xs text-foreground/70">
                            {enq.phone}
                            <br />
                            {enq.email}
                          </td>
                          <td className="py-3 pr-4 text-xs">{enq.courseName}</td>
                          <td className="py-3 pr-4 text-xs text-foreground/65">
                            {formatDate(enq.createdAt)}
                          </td>
                          <td className="py-3">
                            <select
                              value={enq.status}
                              onChange={(e) =>
                                handleEnquiryStatusChange(
                                  enq.id,
                                  e.target.value as EnquiryStatus
                                )
                              }
                              className="rounded-md border border-border-subtle bg-white px-2.5 py-1 text-xs"
                            >
                              {ENQ_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {activeTab === "courses" && (
              <Card className="p-6 space-y-4">
                <h2 className="font-serif text-xl font-semibold">
                  Configured Courses ({courses.length})
                </h2>
                <div className="divide-y divide-border-subtle">
                  {courses.map((c) => (
                    <div
                      key={c.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-medium">{c.name}</p>
                        <p className="text-xs text-foreground/65">
                          {c.category} • {c.duration}
                        </p>
                      </div>
                      <Badge variant="success">{c.admissionStatus}</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === "notices" && (
              <Card className="p-6 space-y-4">
                <h2 className="font-serif text-xl font-semibold">
                  Published Notices ({notices.length})
                </h2>
                <div className="divide-y divide-border-subtle">
                  {notices.map((n) => (
                    <div key={n.id} className="py-3">
                      <div className="flex items-center gap-2 text-xs text-foreground/60 mb-1">
                        <Badge variant="outline">{n.category}</Badge>
                        <span>{formatDate(n.publishedAt)}</span>
                      </div>
                      <p className="font-medium text-sm">{n.title}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === "audit" && (
              <Card className="p-6 space-y-4">
                <h2 className="font-serif text-xl font-semibold">
                  Tenant Audit Logs
                </h2>
                <div className="divide-y divide-border-subtle text-sm">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="py-3">
                      <div className="flex items-center justify-between text-xs text-foreground/60">
                        <span>
                          {log.actorName} ({log.actorRole})
                        </span>
                        <span>{formatDate(log.createdAt)}</span>
                      </div>
                      <p className="mt-1 font-medium text-foreground">
                        {log.action} — {log.entityId}
                      </p>
                      <p className="text-xs text-foreground/75">{log.details}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === "settings" && (
              <Card className="p-6 space-y-4">
                <h2 className="font-serif text-xl font-semibold">
                  Institution Branding &amp; Theme Tokens
                </h2>
                <div className="grid gap-4 sm:grid-cols-3 text-sm">
                  <div className="rounded-md border border-border-subtle p-4">
                    <span className="text-xs text-foreground/60 block">
                      Primary Colour
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className="h-5 w-5 rounded border"
                        style={{
                          backgroundColor: institution.theme.primaryColor,
                        }}
                      />
                      <span className="font-mono text-xs">
                        {institution.theme.primaryColor}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-md border border-border-subtle p-4">
                    <span className="text-xs text-foreground/60 block">
                      Secondary Colour
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className="h-5 w-5 rounded border"
                        style={{
                          backgroundColor: institution.theme.secondaryColor,
                        }}
                      />
                      <span className="font-mono text-xs">
                        {institution.theme.secondaryColor}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-md border border-border-subtle p-4">
                    <span className="text-xs text-foreground/60 block">
                      Accent Colour
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className="h-5 w-5 rounded border"
                        style={{
                          backgroundColor: institution.theme.accentColor,
                        }}
                      />
                      <span className="font-mono text-xs">
                        {institution.theme.accentColor}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
