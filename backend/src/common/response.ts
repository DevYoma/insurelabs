export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export function ok<T>(data: T, message = 'Request successful.'): ApiSuccessResponse<T> {
  return {
    success: true,
    message,
    data,
  };
}

export function fail(code: string, message: string): ApiErrorResponse {
  return {
    success: false,
    error: {
      code,
      message,
    },
  };
}
