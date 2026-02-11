"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, ExternalLink, Clock, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  jobType?: string;
  postedAt?: string;
  url?: string;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const jobTypeConfig: Record<string, { label: string; className: string }> = {
  "full-time": { label: "Full-time", className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400" },
  "part-time": { label: "Part-time", className: "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400" },
  contract: { label: "Contract", className: "bg-violet-500/10 text-violet-600 border-violet-500/20 dark:text-violet-400" },
  remote: { label: "Remote", className: "bg-sky-500/10 text-sky-600 border-sky-500/20 dark:text-sky-400" },
  internship: { label: "Internship", className: "bg-pink-500/10 text-pink-600 border-pink-500/20 dark:text-pink-400" },
};

function getInitials(company: string) {
  return company
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getCompanyColor(company: string) {
  const colors = [
    "from-violet-500 to-indigo-500",
    "from-sky-500 to-cyan-500",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
    "from-rose-500 to-pink-500",
    "from-blue-500 to-violet-500",
  ];
  const index = company.charCodeAt(0) % colors.length;
  return colors[index];
}

export default function JobCard({ job, onOpenAction }: { job: Job; onOpenAction: () => void }) {
  const jobTypeKey = job.jobType?.toLowerCase().replace(/\s+/g, "-") ?? "";
  const typeConfig = jobTypeConfig[jobTypeKey];
  const initials = getInitials(job.company);
  const gradient = getCompanyColor(job.company);

  return (
    <Card
      className={cn(
        "group w-full border bg-card overflow-hidden",
        "transition-all duration-200 ease-out",
        "hover:shadow-lg hover:shadow-black/5 hover:-translate-y-0.5",
        "dark:hover:shadow-black/20",
      )}
    >
      {/* Top accent line — color shifts on hover */}
      <div className={cn("h-0.5 w-full bg-linear-to-r opacity-40 group-hover:opacity-100 transition-opacity", gradient)} />

      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row sm:items-start gap-0">
          {/* Company avatar */}
          <div className="flex sm:flex-col items-center sm:justify-start gap-3 p-4 sm:p-5 sm:pr-0 sm:pt-5">
            <div
              className={cn(
                "shrink-0 h-11 w-11 rounded-xl bg-linear-to-br flex items-center justify-center",
                "text-white text-sm font-bold tracking-wide shadow-sm",
                gradient,
              )}
            >
              {initials}
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0 p-4 pt-3 sm:pt-5 sm:pl-3">
            {/* Title + badge row */}
            <div className="flex flex-wrap items-start gap-2 mb-1.5">
              <h3 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {job.title}
              </h3>
              {typeConfig && (
                <Badge
                  variant="outline"
                  className={cn("shrink-0 text-[11px] font-medium px-2 py-0 h-5 rounded-md border", typeConfig.className)}
                >
                  {typeConfig.label}
                </Badge>
              )}
              {!typeConfig && job.jobType && (
                <Badge variant="secondary" className="shrink-0 text-[11px] font-medium px-2 py-0 h-5 rounded-md">
                  {job.jobType}
                </Badge>
              )}
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5 min-w-0">
                <Building2 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate font-medium text-foreground/80">{job.company}</span>
              </span>
              <span className="text-border hidden sm:inline">·</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{job.location}</span>
              </span>
              {job.postedAt && (
                <>
                  <span className="text-border hidden sm:inline">·</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{timeAgo(job.postedAt)}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Actions — stacks below on mobile, vertical on sm+ */}
          <div className="flex sm:flex-col items-center justify-end gap-2 px-4 pb-4 sm:pb-0 sm:px-4 sm:py-5 sm:pl-2">
            {job.url && (
              <Button size="sm" className="h-8 gap-1.5 text-xs font-medium rounded-lg" onClick={onOpenAction}>
                open
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground"
              aria-label="Save job"
            >
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
