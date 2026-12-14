"use client";

import { useState } from "react";
import { Search, ShieldCheck } from "lucide-react";
import { ApplicationStatus } from "@/types/tenant";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TrackingResult {
  referenceNumber: string;
  courseName: string;
  preferredSession: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
}

export function ApplicationTracker({
  institutionId,
  initialRef = "",
  primaryColor,
}: {
  institutionId: string;
  initialRef?: string;
  primaryColor?: string;
}) {
  const [refInput, setRefInput] = useState(initialRef);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingResult | null>(null);

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!refInput.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/applications/track?institutionId=${encodeURIComponent(
          institutionId
        )}&ref=${encodeURIComponent(refInput.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Application not found.");
      }
      setResult(data.tracking);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to look up reference."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Enter Application Reference (e.g., NBNA-2026-482910)"
            value={refInput}
            onChange={(e) => setRefInput(e.target.value)}
            required
          />
          <Button
            type="submit"
            disabled={loading}
            style={
              primaryColor
                ? { backgroundColor: primaryColor, color: "#ffffff" }
                : undefined
            }
          >
            <Search className="h-4 w-4" />
            {loading ? "Checking..." : "Track Status"}
          </Button>
        </form>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-foreground/60">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          For your privacy, personal contact details and uploaded documents are
          never displayed publicly.
        </p>
      </Card>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {result && (
        <Card className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
            <div>
              <span className="text-xs text-foreground/60 block">
                Reference Number
              </span>
              <span className="font-mono text-lg font-bold text-foreground">
                {result.referenceNumber}
              </span>
            </div>
            <Badge variant="accent" className="text-sm px-3 py-1">
              {result.status}
            </Badge>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-xs text-foreground/60 block">Programme</span>
              <span className="font-medium">{result.courseName}</span>
            </div>
            <div>
              <span className="text-xs text-foreground/60 block">Session</span>
              <span className="font-medium">{result.preferredSession}</span>
            </div>
            <div>
              <span className="text-xs text-foreground/60 block">
                Last Updated
              </span>
              <span className="font-medium">
                {formatDate(result.updatedAt)}
              </span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
