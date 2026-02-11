import { useCallback } from "react";
import axios from "@/lib/axios";
import { apiRequest } from "@/lib/apiClient";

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
