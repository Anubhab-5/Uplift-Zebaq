export type Role = 'super_admin' | 'owner' | 'staff' | 'member';

export interface AuthUser {
  id: number;
  phone: string;
  name: string;
  role: Role;
  gymId: number | null;
}
