"use client";

import Header from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useJobs, useJobsSocket } from "@/hooks/api/useJobs";
import { ApiError } from "@/types/api.types";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import JobCard from "@/components/job/JobCard";
import { useRouter } from "next/navigation";

type Job = {
  _id: string;
  title: string;
  company: string;
  location: string;
  jobType?: string;
  postedAt?: string;
  url?: string;
};

function Jobs() {
  const { getJobs } = useJobs();
  const router = useRouter();
  const { latestJob } = useJobsSocket();

  const [loadingJobs, setLoadingJobs] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");

  const [jobsMap, setJobsMap] = useState<Map<string, Job>>(new Map());
  const [total, setTotal] = useState(0);

  const fetchJobs = useCallback(
    async (pageValue = page, searchValue = search) => {
      try {
        setLoadingJobs(true);

        const response = await getJobs({
          page: pageValue,
          limit,
          search: searchValue,
        });

        if (response.success) {
          const map = new Map<string, Job>();

          response.data.data.forEach((job: Job) => {
            map.set(job._id, job);
          });

          setJobsMap(map);
          setTotal(response.data.meta.total);
        }
      } catch (err: unknown) {
        const error = err as ApiError;
        toast.error(error.message);
      } finally {
        setLoadingJobs(false);
      }
    },
    [getJobs, page, limit, search],
  );

  // ===================== realtime update new job ===================
  useEffect(() => {
    if (!latestJob) return;

    setJobsMap((prev) => {
      const map = new Map(prev);
      map.set(latestJob._id, latestJob);

      // keep latest first (optional)
      const sorted = Array.from(map.values())
        .sort((a, b) => {
          const da = a.postedAt ? new Date(a.postedAt).getTime() : 0;
          const db = b.postedAt ? new Date(b.postedAt).getTime() : 0;
          return db - da;
        })
        .slice(0, limit);

      return new Map(sorted.map((j) => [j._id, j]));
    });

    setTotal((prev) => prev + 1);
  }, [latestJob, limit]);

  useEffect(() => {
    fetchJobs(page);
  }, [fetchJobs, page]);

  const handleSearch = () => {
    setPage(1);
    fetchJobs(1, search);
  };

  const jobsList = useMemo(() => {
    return Array.from(jobsMap.values());
  }, [jobsMap]);

  const hasNext = page * limit < total;

  return (
    <div className="space-y-4">
      <Header title="Jobs" subtitle="Manage Imported Jobs" showBack={false} />

      {/* Search */}
      <div className="flex-1 p-4 md:p-6 lg:p-8 ">
        <div className="flex gap-2 mb-3">
          <Input placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <Button onClick={handleSearch}>Search</Button>
        </div>

        {/* Jobs list */}
        <div className="space-y-3 ">
          {loadingJobs ? (
            <p className="text-sm text-muted-foreground">Loading jobs...</p>
          ) : jobsList.length === 0 ? (
            <p className="text-sm text-muted-foreground">No jobs found</p>
          ) : (
            jobsList.map((job) => <JobCard key={job._id} job={job} onOpenAction={() => router.push(`/jobs/${job._id}`)} />)
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4">
          <Button variant="outline" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </Button>

          <span className="text-sm text-muted-foreground">Page {page}</span>

          <Button variant="outline" disabled={!hasNext} onClick={() => setPage((p) => p + 1)}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Jobs;
