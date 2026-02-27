export enum Role {
  Admin = 'Admin',
  Manager = 'Manager',
  User = 'User',
  Guest = 'Guest',
}

export interface AuthUser {
  name: string;
  email: string;
  roles: Role[];
  token: string;
}
