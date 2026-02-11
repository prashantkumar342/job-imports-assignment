"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, Briefcase, FileStack, CalendarCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import AnalyticsSkeletonLoader from "../skeleton-loaders/AnalyticsSkeletonLoader";

export type AnalyticsData = {
  totalJobs: number;
  totalImportLogs: number;
  today: {
    totalImports: number;
    newJobs: number;
    updatedJobs: number;
  };
};

type StatItem = {
  title: string;
  value?: number;
  icon: React.ReactNode;
  description: string;
  accent: string;
  featured?: boolean;
};

export default function Analytics({ data, loading }: { data: AnalyticsData | null; loading: boolean }) {
  if (loading) return <AnalyticsSkeletonLoader />;

  const stats: StatItem[] = [
    {
      title: "Total Jobs",
      value: data?.totalJobs,
      icon: <Briefcase className="h-4 w-4" />,
      description: "All time",
      accent: "from-violet-500/10 to-violet-500/5",
      featured: true,
    },
    {
      title: "Import Logs",
      value: data?.totalImportLogs,
      icon: <FileStack className="h-4 w-4" />,
      description: "All time",
      accent: "from-sky-500/10 to-sky-500/5",
    },
    {
      title: "Today's Imports",
      value: data?.today?.totalImports,
      icon: <CalendarCheck className="h-4 w-4" />,
      description: "Since midnight",
      accent: "from-emerald-500/10 to-emerald-500/5",
    },
    {
      title: "New Jobs Today",
      value: data?.today?.newJobs,
      icon: <Sparkles className="h-4 w-4" />,
      description: "Since midnight",
      accent: "from-amber-500/10 to-amber-500/5",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((item) => (
          <Card
            key={item.title}
            className={cn("relative overflow-hidden border bg-card transition-all duration-200", "hover:shadow-md hover:-translate-y-0.5")}
          >
            <div className={cn("absolute inset-0 bg-linear-to-br opacity-60 pointer-events-none", item.accent)} />

            <CardHeader className="relative pb-1 pt-4 px-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  {item.icon}
                  <CardTitle className="text-xs font-medium uppercase">{item.title}</CardTitle>
                </div>
                <ArrowUpRight className="h-3 w-3 text-muted-foreground/50" />
              </div>
            </CardHeader>

            <CardContent className="relative pb-4 pt-1 px-4">
              <p className="text-2xl font-bold tracking-tight tabular-nums">{item.value?.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-0.5 font-medium">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
