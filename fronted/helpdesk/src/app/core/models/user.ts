export type Role = 'ADMIN' | 'TECHNICIAN' | 'CLIENT';

export interface User {
  id: string;
  full_name: string;
  email: string;
  role: Role;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthData {
  user: User;
  token: string;
}

export interface UserListItem {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  is_active: boolean;
  created_at: string;
  roles: { name: Role };
}