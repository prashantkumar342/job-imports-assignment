import { apiRequest } from "@/lib/apiClient";
import axios from "@/lib/axios";
import { useCallback } from "react";

export const useProfile = () => {
  // ============= get user data  =============
  const getUser = useCallback(async () => {
    return apiRequest(axios.post("/user/get-user"));
  }, []);

  return {
    getUser,
  };
};
