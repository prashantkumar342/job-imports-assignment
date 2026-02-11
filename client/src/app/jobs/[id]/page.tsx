"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import type { MongoJob } from "@/components/job/JobDetail";
import JobDetailPage from "@/components/job/JobDetail";
import { useJobs } from "@/hooks/api/useJobs";
import type { ApiError } from "@/types/api.types";
import { Skeleton } from "@/components/ui/skeleton";

function JobDetailSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Skeleton className="h-4 w-24" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-28 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function JobDetailsPage() {
  const params = useParams();
  const id = params?.id as string;

  const { getJobById } = useJobs();
  const [loadingData, setLoadingData] = useState(false);
  const [jobData, setJobData] = useState<MongoJob | null>(null);

  const fetchJob = useCallback(async () => {
    if (!id) return;
    try {
      setLoadingData(true);
      const response = await getJobById(id);
      console.log(response);
      if (response.success) {
        setJobData(response.data);
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      toast.error(error.message);
    } finally {
      setLoadingData(false);
    }
  }, [id, getJobById]);

  useEffect(() => {
    console.log(id);
    fetchJob();
  }, [fetchJob, id]);

  if (loadingData) return <JobDetailSkeleton />;

  if (!jobData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] text-muted-foreground gap-2">
        <p className="text-sm font-medium">Job not found</p>
        <p className="text-xs opacity-60">This listing may have been removed or the ID is invalid.</p>
      </div>
    );
  }

  return <JobDetailPage job={jobData} />;
}
