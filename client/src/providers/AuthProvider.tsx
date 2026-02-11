"use client";

import { Spinner } from "@/components/ui/spinner";
import { useProfile } from "@/hooks/api/useProfile";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const logout = useAuthStore((s) => s.logout);
  const [loading, setLoading] = useState(false);

  const { getUser } = useProfile();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const fetchResponse = await getUser();
        setAuth(fetchResponse.data);
        if (fetchResponse.success) {
          router.push("/dashboard");
        }
      } catch {
        logout();
        router.replace("/");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [logout, getUser, setAuth]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="w-fit h-fit">
          <Spinner />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
