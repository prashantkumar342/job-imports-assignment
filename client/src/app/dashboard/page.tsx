"use client";

import Analytics, { AnalyticsData } from "@/components/analytic/Analytics";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { useAnalytics, useAnalyticsSocket } from "@/hooks/api/useAnalytics";
import { useProfile } from "@/hooks/api/useProfile";
import { useAuthStore } from "@/store/auth.store";
import { RefreshCcw } from "lucide-react";
import { ApiError } from "next/dist/server/api-utils";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

function Dashboard() {
  const { latestAnalytic } = useAnalyticsSocket();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  const logout = useAuthStore((s) => s.logout);
  const { getDashboardAnalytics } = useAnalytics();

  const { getUser } = useProfile();
  const fetchAnalytics = useCallback(async () => {
    try {
      setLoadingAnalytics(true);
      const response = await getDashboardAnalytics();
      if (response.success) {
        setAnalytics(response.data);
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      toast.error(error.message);
    } finally {
      setLoadingAnalytics(false);
    }
  }, [getDashboardAnalytics]);

  useEffect(() => {
    fetchAnalytics();
  }, [getDashboardAnalytics, fetchAnalytics]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const loginResponse = await getUser();
        setAuth(loginResponse.data);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [logout, getUser, setAuth]);
  // ================= realtime update of Analytics data ==================
  useEffect(() => {
    if (!latestAnalytic) return;

    setAnalytics(latestAnalytic);
    toast.success("Analytics updated");
  }, [latestAnalytic]);

  if (loading) {
    return (
      <div className="flex justify-center my-auto">
        <Spinner />
      </div>
    );
  }

  return (
    <div>
      <Header title="Jobs Dashboard" showBack={false} />

      <div className="flex-1 p-4 md:p-6 lg:p-8 ">
        {/*ui Header*/}
        <div className="mb-2 flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold tracking-tight text-foreground">Overview</h2>
            <Separator orientation="vertical" className="h-4" />
            <Badge variant="secondary" className="text-xs font-normal rounded-md px-2 py-0.5 gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
              Live
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <span className=" text-xs text-muted-foreground tabular-nums">Updated just now</span>
            <Button size="icon" onClick={() => fetchAnalytics()} disabled={loadingAnalytics || loading}>
              <RefreshCcw />
            </Button>
          </div>
        </div>
        <Analytics data={analytics} loading={loadingAnalytics} />
      </div>
    </div>
  );
}

export default Dashboard;
