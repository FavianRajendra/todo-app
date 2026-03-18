export interface UserProfile {
  name: string;
  email: string;
  username: string;   // kept for display/settings compatibility — mirrors name
  passwordHash: string;
  avatarUrl?: string;
  bio?: string;
}
