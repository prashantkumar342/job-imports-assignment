import { AxiosError, AxiosResponse } from "axios";
import { ApiResponseError } from "@/types/api.types";

export async function apiRequest<T>(promise: Promise<AxiosResponse<T>>): Promise<T> {
  try {
    const res = await promise;
    return res.data;
  } catch (err: unknown) {
    const error = err as AxiosError<ApiResponseError>;
    throw error.response?.data;
  }
}
