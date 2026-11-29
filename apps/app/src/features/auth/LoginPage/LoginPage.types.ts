export type AuthMode = 'signIn' | 'createAccount';

export interface Credentials {
  username: string;
  password: string;
  /** Only sent when creating an account. */
  inviteCode?: string;
}
