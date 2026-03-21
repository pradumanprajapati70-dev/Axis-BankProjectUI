import { HttpErrorResponse } from '@angular/common/http';

export type ApiEnvelope<T> = T | { data?: T; message?: string };

export function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : null;
}

export function unwrapApiData<T>(response: ApiEnvelope<T>): T {
  const record = asRecord(response);
  if (record && 'data' in record && record['data'] !== undefined) {
    return record['data'] as T;
  }

  return response as T;
}

export function readString(source: Record<string, unknown> | null, keys: string[]): string | undefined {
  if (!source) {
    return undefined;
  }

  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }
  }

  return undefined;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse) {
    const payload = asRecord(error.error);
    const message = readString(payload, ['message', 'error', 'title', 'detail']);

    if (message) {
      return message;
    }

    if (typeof error.error === 'string' && error.error.trim()) {
      return error.error.trim();
    }

    if (error.status === 0) {
      return 'API server tak request nahi pahunchi. Backend URL, CORS ya proxy check karein.';
    }
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message.trim();
  }

  return fallback;
}