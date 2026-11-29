import type { SessionUser } from '@travel/shared';
import type { Handlers } from './container';

/** Bindings configured in wrangler.jsonc plus secrets / .dev.vars. */
export interface Bindings {
  DB: D1Database;
  IMAGES: KVNamespace;
  ASSETS: Fetcher;
  /** Signs session cookies. Secret: `npx wrangler secret put SESSION_SECRET`. */
  SESSION_SECRET?: string;
  /** Comma-separated emails whose Google accounts may sign in. Secret: `npx wrangler secret put ALLOWED_EMAILS`. */
  ALLOWED_EMAILS?: string;
  /** Invite code needed to create a username account. Secret: `npx wrangler secret put SIGNUP_CODE`. */
  SIGNUP_CODE?: string;
  /** Firebase project whose sign-ins we accept (public; set in wrangler.jsonc vars). */
  FIREBASE_PROJECT_ID?: string;
  /** "true" in local dev only (.dev.vars): enables CORS for the Expo dev server. */
  DEV?: string;
}

/** Hono generics for this app: bindings plus per-request variables set by middleware. */
export interface AppEnv {
  Bindings: Bindings;
  Variables: {
    /** All handlers, wired to this request's bindings (set in index.ts). */
    handlers: Handlers;
    /** The signed-in user (set by requireUser). */
    user: SessionUser;
  };
}
