import { apiRequest } from "@/lib/apiClient";
import axios from "@/lib/axios";

import { useCallback } from "react";

export const useAuth = () => {
  // ============= admin login =============
  const adminLogin = useCallback(async (creds: { email: string; password: string }) => {
    return apiRequest(axios.post("//admin/login", creds));
  }, []);

  // ============= logout =============
  const logout = useCallback(async () => {
    return apiRequest(axios.post("//logout"));
  }, []);

  return { adminLogin, logout };
};
