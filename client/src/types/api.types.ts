export interface ApiResponseError {
  response?: {
    data: ApiError;
  };
}

export interface ApiError {
  message: string;
  error?: string;
  statusCode?: number;
}
