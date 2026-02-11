"use client";

import Login from "@/components/auth/Login";
import { useAuth } from "@/hooks/api/useAuth";
import { ApiError } from "next/dist/server/api-utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

function Auth() {
  const router = useRouter();
  const { adminLogin } = useAuth();

  const onLogin = async (creds: { email: string; password: string }) => {
    try {
      console.log(creds, "these are creds");
      const response = await adminLogin(creds);

      if (response.success) {
        router.push("/dashboard");
        toast.success(response.message);
      }
    } catch (err: unknown) {
      const error = err as ApiError;
      toast.error(error.message);
    }
  };

  return (
    <div className="h-screen w-screen">
      <Login onLoginAction={onLogin} />
    </div>
  );
}

export default Auth;
