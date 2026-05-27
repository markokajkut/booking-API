import { Role } from "@/entities/User";

export type AuthUser = {
  id: string;
  name: string;
  role: Role;
};
