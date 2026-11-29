/**
 * Low-level HTTP client shared by every *.api.ts file.
 *
 * API_URL:
 *  - production web build: '' (same origin: the Cloudflare Worker serves both the app and /api)
 *  - local dev: http://localhost:8787 (`wrangler dev`)
 *  - override with EXPO_PUBLIC_API_URL (e.g. the deployed URL when running the iOS app)
 */
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? (__DEV__ ? 'http://localhost:8787' : '');

/** An error response from the API, with its HTTP status. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const unauthorizedListeners = new Set<() => void>();

/** Runs `listener` whenever any request comes back 401 (session expired or signed out). Returns an unsubscribe. */
export function onUnauthorized(listener: () => void): () => void {
  unauthorizedListeners.add(listener);
  return () => unauthorizedListeners.delete(listener);
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  // `include` sends the HttpOnly session cookie, also cross-origin in local dev (8081 → 8787).
  const res = await fetch(`${API_URL}${path}`, { ...init, credentials: 'include' });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    if (res.status === 401) unauthorizedListeners.forEach((listener) => listener());
    throw new ApiError(res.status, body.error ?? `Request failed (${res.status})`);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export function jsonInit(method: string, body: unknown): RequestInit {
  return { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}
