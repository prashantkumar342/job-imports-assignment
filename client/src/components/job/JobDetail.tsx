"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Building2,
  Clock,
  ExternalLink,
  Bookmark,
  Share2,
  CalendarDays,
  RefreshCw,
  Globe,
  Briefcase,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Header from "../Header";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface MongoJob {
  _id: { $oid: string } | string;
  jobId: string;
  title: string;
  company: string;
  location: string;
  jobType?: string;
  description?: string;
  contentHtml?: string;
  image?: string;
  url?: string;
  postedAt?: { $date: string } | string;
  source?: string;
  isDeleted?: boolean;
  createdAt?: { $date: string } | string;
  updatedAt?: { $date: string } | string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function resolveDate(val?: { $date: string } | string): Date | null {
  if (!val) return null;
  const raw = typeof val === "string" ? val : val.$date;
  const d = new Date(raw);
  return isNaN(d.getTime()) ? null : d;
}

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function getInitials(company: string): string {
  return company
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getlinear(company: string): string {
  const linears = [
    "from-violet-500 to-indigo-600",
    "from-sky-500 to-blue-600",
    "from-emerald-500 to-teal-600",
    "from-amber-500 to-orange-500",
    "from-rose-500 to-pink-600",
    "from-cyan-500 to-sky-600",
  ];
  return linears[company.charCodeAt(0) % linears.length];
}

const jobTypeBadge: Record<string, string> = {
  "full time": "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400",
  "full-time": "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400",
  "part time": "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400",
  "part-time": "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400",
  contract: "bg-violet-500/10 text-violet-600 border-violet-500/20 dark:text-violet-400",
  remote: "bg-sky-500/10 text-sky-600 border-sky-500/20 dark:text-sky-400",
  internship: "bg-pink-500/10 text-pink-600 border-pink-500/20 dark:text-pink-400",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function MetaChip({ icon, label, className }: { icon: React.ReactNode; label: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm text-muted-foreground", className)}>
      {icon}
      {label}
    </span>
  );
}

function InfoCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border">
      <span className="mt-0.5 text-muted-foreground shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-0.5">{label}</p>
        <p className="text-sm font-medium text-foreground truncate">{value}</p>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function JobDetailPage({ job }: { job: MongoJob }) {
  const postedDate = resolveDate(job.postedAt);
  const updatedDate = resolveDate(job.updatedAt);
  const createdDate = resolveDate(job.createdAt);
  const linear = getlinear(job.company);
  const jobTypeKey = job.jobType?.toLowerCase() ?? "";
  const badgeClass = jobTypeBadge[jobTypeKey];
  const sourceDomain = job.source ? new URL(job.source).hostname.replace("www.", "") : null;

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero Banner ─────────────────────────────────────────── */}
      <Header title={job.title} subtitle={job.company} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 lg:gap-8">
          {/* ══ LEFT COLUMN ══════════════════════════════════════════ */}
          <div className="space-y-6">
            {/* ── Job Header Card ──────────────────────────────────── */}
            <Card className="overflow-hidden border shadow-sm">
              <div className={cn("h-1 bg-linear-to-r", linear)} />
              <CardContent className="p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Company logo / avatar */}
                  <div className="flex items-center gap-4 sm:block">
                    {job.image ? (
                      <div className="shrink-0 h-14 w-14 sm:h-16 sm:w-16 rounded-2xl overflow-hidden border bg-white shadow-sm">
                        <img src={job.image} alt={job.company} className="h-full w-full object-contain p-1" />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "shrink-0 h-14 w-14 sm:h-16 sm:w-16 rounded-2xl flex items-center justify-center",
                          "text-white font-bold text-lg shadow-sm bg-linear-to-br",
                          linear,
                        )}
                      >
                        {getInitials(job.company)}
                      </div>
                    )}
                  </div>

                  {/* Title block */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {job.jobType && (
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[11px] font-semibold px-2.5 py-0.5 h-5 rounded-full border",
                            badgeClass ?? "bg-secondary text-secondary-foreground",
                          )}
                        >
                          {job.jobType}
                        </Badge>
                      )}
                      {postedDate && <span className="text-xs text-muted-foreground">{timeAgo(postedDate)}</span>}
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight mb-2">{job.title}</h1>

                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
                      <MetaChip icon={<Building2 className="h-4 w-4 shrink-0" />} label={job.company} />
                      <MetaChip icon={<MapPin className="h-4 w-4 shrink-0" />} label={job.location} />
                      {sourceDomain && <MetaChip icon={<Globe className="h-4 w-4 shrink-0" />} label={sourceDomain} />}
                    </div>
                  </div>
                </div>

                <Separator className="my-5" />

                {/* CTA row */}
                <div className="flex flex-wrap items-center gap-3">
                  {job.url && (
                    <Button size="default" className="gap-2 rounded-xl font-semibold" onClick={() => window.open(job.url, "_blank")}>
                      Apply Now
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                  <Button variant="outline" size="default" className="gap-2 rounded-xl">
                    <Bookmark className="h-4 w-4" />
                    Save
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl ml-auto">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* ── Short Description ────────────────────────────────── */}
            {job.description && (
              <Card className="border shadow-sm">
                <CardContent className="p-5 sm:p-7">
                  <h2 className="text-base font-semibold tracking-tight mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Overview
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
                </CardContent>
              </Card>
            )}

            {/* ── Full Job Description ─────────────────────────────── */}
            {job.contentHtml && (
              <Card className="border shadow-sm">
                <CardContent className="p-5 sm:p-7">
                  <h2 className="text-base font-semibold tracking-tight mb-5">Job Description</h2>
                  <div
                    className={cn(
                      "prose prose-sm dark:prose-invert max-w-none",
                      // Scoped prose overrides
                      "[&_h2]:text-base [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-foreground",
                      "[&_h3]:text-sm [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-foreground",
                      "[&_p]:text-sm [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:my-2",
                      "[&_ul]:pl-4 [&_ul]:space-y-1.5 [&_ul]:my-3",
                      "[&_li]:text-sm [&_li]:text-muted-foreground [&_li]:leading-relaxed",
                      "[&_li]:marker:text-primary",
                      "[&_strong]:text-foreground [&_strong]:font-semibold",
                      "[&_u]:no-underline [&_u]:text-foreground [&_u]:font-semibold",
                      "[&_h2:first-child]:mt-0",
                    )}
                    dangerouslySetInnerHTML={{ __html: job.contentHtml }}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* ══ RIGHT SIDEBAR ════════════════════════════════════════ */}
          <div className="space-y-4">
            {/* ── Quick Info ───────────────────────────────────────── */}
            <Card className="border shadow-sm">
              <CardContent className="p-5 space-y-3">
                <h3 className="text-sm font-semibold tracking-tight">Job Details</h3>
                <div className="space-y-2.5">
                  {job.jobType && <InfoCard label="Job Type" value={job.jobType} icon={<Briefcase className="h-4 w-4" />} />}
                  <InfoCard label="Location" value={job.location} icon={<MapPin className="h-4 w-4" />} />
                  <InfoCard label="Company" value={job.company} icon={<Building2 className="h-4 w-4" />} />
                  {postedDate && <InfoCard label="Posted" value={formatDate(postedDate)} icon={<CalendarDays className="h-4 w-4" />} />}
                  {updatedDate && <InfoCard label="Last Updated" value={timeAgo(updatedDate)} icon={<RefreshCw className="h-4 w-4" />} />}
                  {sourceDomain && <InfoCard label="Source" value={sourceDomain} icon={<Globe className="h-4 w-4" />} />}
                </div>
              </CardContent>
            </Card>

            {/* ── Timestamps ───────────────────────────────────────── */}
            {(createdDate || updatedDate) && (
              <Card className="border shadow-sm bg-muted/30">
                <CardContent className="p-5 space-y-2">
                  <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">Activity</h3>
                  {createdDate && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        Imported
                      </span>
                      <span className="font-medium text-foreground">{timeAgo(createdDate)}</span>
                    </div>
                  )}
                  {updatedDate && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <RefreshCw className="h-3.5 w-3.5" />
                        Updated
                      </span>
                      <span className="font-medium text-foreground">{timeAgo(updatedDate)}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* ── Apply CTA ────────────────────────────────────────── */}
            {job.url && (
              <Card className={cn("border-0 overflow-hidden shadow-sm bg-linear-to-br", linear)}>
                <CardContent className="p-5 text-white text-center space-y-3">
                  <p className="text-sm font-semibold opacity-90">Ready to apply?</p>
                  <p className="text-xs opacity-70 leading-relaxed">
                    Review the full requirements and submit your application on the official listing.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full rounded-xl font-semibold gap-2 bg-white/20 hover:bg-white/30 text-white border-white/20 border backdrop-blur-sm"
                    onClick={() => window.open(job.url, "_blank")}
                  >
                    Apply on {sourceDomain ?? "site"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
