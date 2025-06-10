import { IUser } from "src/types/official/user";
import { ZodNullable } from "zod";

export type UserType = Record<string, any> | null;

export type AuthState = {
  user: IUser | null;
  loading: boolean;
};

export type AuthContextValue = {
  user: IUser | null;
  loading: boolean;
  authenticated: boolean;
  unauthenticated: boolean;
  checkUserSession?: () => Promise<void>;
  setState?: (state: Partial<AuthState>) => void;
};
