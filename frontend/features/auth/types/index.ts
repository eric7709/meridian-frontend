// Auth: every type this feature exposes, plus the enums it owns.

import { z } from 'zod';
import type {  UserResponse } from "@/features/user/types";

// ───────────────────────────────────────────────────────────
// API Request / Response Types
// ───────────────────────────────────────────────────────────

/** ForgotPasswordRequest */
export interface ForgotPasswordRequest {
  email?: string;
}

/** ForgotPasswordResponse */
export interface ForgotPasswordResponse {
  message?: string;
  resetToken?: string;
  resetLink?: string;
}

/** LoginRequest */
export interface LoginRequest {
  identifier?: string;
  password?: string;
}

/** LoginResponse */
export interface LoginResponse {
  accessToken?: string;
  refreshToken?: string;
  tokenType?: string;
  expiresInMinutes?: number;
  refreshExpiresInMinutes?: number;
  user?: UserResponse;
}

/** LogoutRequest */
export interface LogoutRequest {
  refreshToken?: string;
  allDevices?: boolean;
}

/** RefreshTokenRequest */
export interface RefreshTokenRequest {
  refreshToken?: string;
}

/** ResetPasswordRequest */
export interface ResetPasswordRequest {
  token?: string;
  newPassword?: string;
}

/** TokenResponse */
export interface TokenResponse {
  accessToken?: string;
  refreshToken?: string;
  tokenType?: string;
  expiresInMinutes?: number;
  refreshExpiresInMinutes?: number;
}

// ───────────────────────────────────────────────────────────
// UI Form Schema (Zod) → Used by react-hook-form
// ───────────────────────────────────────────────────────────

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your ID or email'),
  password: z.string().min(1, 'Enter your password'),
  rememberMe: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;