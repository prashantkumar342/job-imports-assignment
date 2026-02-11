import { apiRequest } from "@/lib/apiClient";
import axios from "@/lib/axios";

import { useCallback } from "react";

export const useImportLogs = () => {
  // ============= get-dashboard-analytics =============
  const getImportLogs = useCallback(
    async ({
      page,
      limit,
      search,
      fromDate,
      toDate,
    }: {
      page: number;
      limit: number;
      search?: string;
      fromDate?: Date | "";
      toDate?: Date | "";
    }) => {
      return apiRequest(axios.get(`/import-logs?limit=${limit}&page=${page}&search=${search}&fromDate=${fromDate}&toDate=${toDate}`));
    },
    [],
  );

  return { getImportLogs };
};
