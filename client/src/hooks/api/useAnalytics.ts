import { apiRequest } from "@/lib/apiClient";
import axios from "@/lib/axios";
import { getSocket } from "@/lib/socketManager";

import { useCallback, useEffect, useState } from "react";

export const useAnalytics = () => {
  // ============= get-dashboard-analytics =============
  const getDashboardAnalytics = useCallback(async () => {
    return apiRequest(axios.get("/analytic/get-dashboard-analytics"));
  }, []);

  return { getDashboardAnalytics };
};

export const useAnalyticsSocket = () => {
  const [latestAnalytic, setLatestAnalytic] = useState(null);

  useEffect(() => {
    const socket = getSocket("analytics");

    socket.on("analytics:new", setLatestAnalytic);

    return () => {
      socket.off("analytics:new");
    };
  }, []);

  return { latestAnalytic };
};
