import type { SessionUser } from '@travel/shared';

/** Data access for users (D1 `users` table). The only auth file that runs SQL. */
export function createAuthRepository(db: D1Database) {
  return {
    /** True if this Firebase account was admitted before (has a users row). */
    async isKnown(firebaseUid: string): Promise<boolean> {
      return !!(await db.prepare('SELECT 1 FROM users WHERE firebase_uid = ?').bind(firebaseUid).first());
    },

    /**
     * Creates the user on first sign-in, otherwise refreshes their email/name.
     * Either way, records this sign-in as `last_login_at`.
     */
    async recordSignIn(profile: { firebaseUid: string; email: string; name: string }): Promise<SessionUser> {
      const row = await db
        .prepare(
          `INSERT INTO users (firebase_uid, email, name, last_login_at) VALUES (?, ?, ?, ?)
           ON CONFLICT(firebase_uid) DO UPDATE SET email = excluded.email, name = excluded.name,
             last_login_at = excluded.last_login_at
           RETURNING id, email, name`,
        )
        .bind(profile.firebaseUid, profile.email, profile.name, new Date().toISOString())
        .first<SessionUser>();
      if (!row) throw new Error('Failed to record sign-in');
      return row;
    },
  };
}

export type AuthRepository = ReturnType<typeof createAuthRepository>;
