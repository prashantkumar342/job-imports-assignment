"use client";

import Header from "@/components/Header";
import { ApiError } from "@/types/api.types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useImportLogs, useImportLogsSocket } from "@/hooks/api/useImportLogs";
import ImportLogFilters from "@/components/import-logs/ImportLogsFilter";
import { ChevronLeft, ChevronRight, FileX, RefreshCcw } from "lucide-react";
import { useJobs } from "@/hooks/api/useJobs";
import { Spinner } from "@/components/ui/spinner";

type ImportLog = {
  _id: string;
  fileName: string;
  totalFetched: number;
  totalImported: number;
  newJobs: number;
  updatedJobs: number;
  failedJobs: number;
  createdAt: string;
};

// Prevent first mount from double-fetching since filter useEffects also fire
let isMounted = false;

function ImportLogs() {
  const { latestLog } = useImportLogsSocket();

  const { getImportLogs } = useImportLogs();
  const { fetchAndImportJobs } = useJobs();

  const [loadingLogs, setLoadingLogs] = useState(false);
  const [importing, setImporting] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [search, setSearch] = useState("");
  const [logsMap, setLogsMap] = useState<Map<string, ImportLog>>(new Map());
  const [total, setTotal] = useState(0);
  const [fromDate, setFromDate] = useState<Date | "">("");
  const [toDate, setToDate] = useState<Date | "">("");

  // Stable ref so fetchLogs doesn't go stale
  const filtersRef = useRef({ page, search, fromDate, toDate });
  filtersRef.current = { page, search, fromDate, toDate };

  const fetchLogs = useCallback(
    async (overridePage?: number) => {
      const { page: p, search: s, fromDate: fd, toDate: td } = filtersRef.current;
      const activePage = overridePage ?? p;

      try {
        setLoadingLogs(true);
        const response = await getImportLogs({
          page: activePage,
          limit,
          search: s,
          fromDate: fd,
          toDate: td,
        });

        if (response.success) {
          const map = new Map<string, ImportLog>();
          response.data.data.forEach((log: ImportLog) => map.set(log._id, log));
          setLogsMap(map);
          setTotal(response.data.meta.total);
        }
      } catch (err: unknown) {
        const error = err as ApiError;
        toast.error(error.message);
      } finally {
        setLoadingLogs(false);
      }
    },
    [getImportLogs],
  );

  // =================== listen for new log via socket ===================
  useEffect(() => {
    if (!latestLog) return;

    setLogsMap((prev) => {
      const map = new Map(prev);
      map.set(latestLog._id, latestLog);

      // keep latest first
      const sorted = Array.from(map.values())
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, limit);

      return new Map(sorted.map((l) => [l._id, l]));
    });

    setTotal((prev) => prev + 1);
  }, [latestLog]);

  // Initial load
  useEffect(() => {
    fetchLogs(1);
  }, [fetchLogs]);

  // Re-fetch when page changes
  useEffect(() => {
    if (!isMounted) {
      isMounted = true;
      return;
    }
    fetchLogs(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleApply = useCallback(() => {
    setPage(1);
    fetchLogs(1);
  }, [fetchLogs]);

  const logsList = useMemo(() => Array.from(logsMap.values()), [logsMap]);
  const totalPages = Math.ceil(total / limit);
  const hasNext = page * limit < total;
  const hasPrev = page > 1;

  const handleFetchAndImportJobs = async () => {
    try {
      setImporting(true);
      const response = await fetchAndImportJobs();
      console.log(response);
      if (response.success) {
        toast.success("Jobs imported successfully");
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      toast.error(error.message);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-4">
      <Header title="Import Logs" subtitle="Manage Logs of Imported Jobs" showBack={false} />

      <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-5">
        {/* Filters */}
        <ImportLogFilters
          search={search}
          setSearch={setSearch}
          fromDate={fromDate}
          toDate={toDate}
          setFromDate={setFromDate}
          setToDate={setToDate}
          onApply={handleApply}
        />
        <Button onClick={handleFetchAndImportJobs} disabled={importing} className="flex items-center gap-2">
          {importing ? (
            <>
              <Spinner className="animate-spin" />
              <span>Fetching...</span>
            </>
          ) : (
            <>
              <RefreshCcw size={18} />
              <span>Fetch Jobs</span>
            </>
          )}
        </Button>

        {/* Table */}
        <div className="rounded-xl border bg-card overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="font-semibold text-xs uppercase tracking-wide">Source</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wide">Fetched</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wide">Imported</TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wide">
                  <span className="text-emerald-600">New</span>
                </TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wide">
                  <span className="text-sky-600">Updated</span>
                </TableHead>
                <TableHead className="font-semibold text-xs uppercase tracking-wide">
                  <span className="text-destructive">Failed</span>
                </TableHead>
                <TableHead className="text-right font-semibold text-xs uppercase tracking-wide">Created</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loadingLogs ? (
                // Skeleton rows
                Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <Skeleton className="h-4 w-48" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-10" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-10" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-8" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-8" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-8" />
                    </TableCell>
                    <TableCell className="flex justify-end">
                      <Skeleton className="h-4 w-32" />
                    </TableCell>
                  </TableRow>
                ))
              ) : logsList.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <FileX className="h-8 w-8 opacity-40" />
                      <p className="text-sm font-medium">No logs found</p>
                      <p className="text-xs opacity-60">Try adjusting your filters</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                logsList.map((log) => (
                  <TableRow key={log._id} className="group transition-colors">
                    <TableCell className="font-medium max-w-55 lg:max-w-[320px] truncate text-sm">{log.fileName}</TableCell>
                    <TableCell className="text-sm tabular-nums text-muted-foreground">{log.totalFetched.toLocaleString()}</TableCell>
                    <TableCell className="text-sm tabular-nums text-muted-foreground">{log.totalImported.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 tabular-nums font-semibold text-xs"
                      >
                        +{log.newJobs}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-sky-500/10 text-sky-600 border-sky-500/20 tabular-nums font-semibold text-xs">
                        ↑{log.updatedJobs}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {log.failedJobs > 0 ? (
                        <Badge
                          variant="outline"
                          className="bg-destructive/10 text-destructive border-destructive/20 tabular-nums font-semibold text-xs"
                        >
                          ✕{log.failedJobs}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground/40 text-xs">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {new Date(log.createdAt).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <Button variant="outline" size="sm" disabled={!hasPrev || loadingLogs} onClick={() => setPage((p) => p - 1)} className="gap-1.5">
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Page</span>
            <span className="font-semibold text-foreground tabular-nums">{page}</span>
            {totalPages > 0 && (
              <>
                <span>of</span>
                <span className="font-semibold text-foreground tabular-nums">{totalPages}</span>
              </>
            )}
            {total > 0 && <span className="hidden sm:inline text-xs ml-1 opacity-60">({total.toLocaleString()} total)</span>}
          </div>

          <Button variant="outline" size="sm" disabled={!hasNext || loadingLogs} onClick={() => setPage((p) => p + 1)} className="gap-1.5">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ImportLogs;
