import { apiRequest } from "@/lib/apiClient";
import axios from "@/lib/axios";

import { useCallback } from "react";

export const useAnalytics = () => {
  // ============= get-dashboard-analytics =============
  const getDashboardAnalytics = useCallback(async () => {
    return apiRequest(axios.get("/analytic/get-dashboard-analytics"));
  }, []);

  return { getDashboardAnalytics };
};
