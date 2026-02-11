import { apiRequest } from "@/lib/apiClient";
import axios from "@/lib/axios";
import { getSocket } from "@/lib/socketManager";
import { ImportLog } from "@/types/logs.types";

import { useCallback, useEffect, useState } from "react";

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

export const useImportLogsSocket = () => {
  const [latestLog, setLatestLog] = useState<ImportLog | null>(null);

  useEffect(() => {
    const socket = getSocket("import-logs");

    socket.on("import-log:new", setLatestLog);

    return () => {
      socket.off("import-log:new");
    };
  }, []);

  return { latestLog };
};
