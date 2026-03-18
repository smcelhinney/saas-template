// Common types shared across packages

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
}

export interface VersionInfo {
  version: string;
  name: string;
}

