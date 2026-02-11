import { useCallback, useEffect, useState } from "react";
import axios from "@/lib/axios";
import { apiRequest } from "@/lib/apiClient";
import { Job } from "@/components/job/JobCard";
import { getSocket } from "@/lib/socketManager";

export const useJobs = () => {
  // ============= get jobs =============
  const getJobs = useCallback(async ({ page, limit, search }: { page: number; limit: number; search?: string }) => {
    return apiRequest(axios.get(`/jobs?limit=${limit}&page=${page}&search=${search}`));
  }, []);

  // ============= import jobs manually =============
  const fetchAndImportJobs = useCallback(async () => {
    return apiRequest(axios.post(`/jobs/fetch`));
  }, []);

  // ============= get job by id =============
  const getJobById = useCallback(async (id: string) => {
    return apiRequest(axios.get(`/jobs/${id}`));
  }, []);

  return { getJobs, getJobById, fetchAndImportJobs };
};

export const useJobsSocket = () => {
  const [latestJob, setLatestJob] = useState<Job | null>(null);

  useEffect(() => {
    const socket = getSocket("job");

    socket.on("job:new", setLatestJob);

    return () => {
      socket.off("job:new");
    };
  }, []);

  return { latestJob };
};
