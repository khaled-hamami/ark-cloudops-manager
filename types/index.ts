export type Role = "ADMIN" | "DEVOPS" | "VIEWER";

export interface User {
  id: number;
  email: string;
  fullName: string;
  role: Role;
}