// ── Authentication endpoints ───────────────────────────────────

import type { Client } from "./client.js"
import type { Result } from "./result.js"
import { ok, err } from "./result.js"
import type {
  ID,
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  DeviceFingerprint,
  RefreshSessionResponse,
  TotpEnrollment,
  RecoveryCodesStatus,
  WebAuthnCredential,
} from "./types.js"

// ── Register ───────────────────────────────────────────────────

export async function register(
  c: Client,
  req: RegisterRequest,
): Promise<Result<RegisterResponse>> {
  return c.post<RegisterResponse>("/api/v1/auth/register", req)
}

// ── Login ──────────────────────────────────────────────────────

export async function login(
  c: Client,
  req: LoginRequest,
): Promise<Result<LoginResponse>> {
  return c.post<LoginResponse>("/api/v1/auth/login", req)
}

// ── Logout ─────────────────────────────────────────────────────

export async function logout(c: Client): Promise<Result<void>> {
  return c.post<void>("/api/v1/auth/logout")
}

export async function logoutAll(c: Client): Promise<Result<void>> {
  return c.post<void>("/api/v1/auth/logout-all")
}

// ── Session Refresh ────────────────────────────────────────────

export async function refreshSession(
  c: Client,
): Promise<Result<RefreshSessionResponse>> {
  return c.post<RefreshSessionResponse>("/api/v1/auth/refresh")
}

// ── Email Verification ─────────────────────────────────────────

export async function verifyEmail(
  c: Client,
  token: string,
): Promise<Result<{ verified: boolean; message: string }>> {
  return c.post("/api/v1/auth/verify-email", { token })
}

// ── Password Reset ─────────────────────────────────────────────

export async function forgotPassword(
  c: Client,
  email: string,
): Promise<Result<void>> {
  return c.post("/api/v1/auth/forgot-password", { email })
}

export async function resetPassword(
  c: Client,
  token: string,
  newPassword: string,
): Promise<Result<void>> {
  return c.post("/api/v1/auth/reset-password", { token, new_password: newPassword })
}

// ── TOTP ───────────────────────────────────────────────────────

export async function enrollTotp(c: Client): Promise<Result<TotpEnrollment>> {
  return c.post<TotpEnrollment>("/api/v1/auth/totp/enroll")
}

export async function verifyTotpEnrollment(
  c: Client,
  totpId: ID,
  code: string,
): Promise<Result<void>> {
  return c.post("/api/v1/auth/totp/verify-enrollment", { totp_id: totpId, code })
}

export async function verifyTotpChallenge(
  c: Client,
  mfaToken: string,
  code: string,
): Promise<Result<LoginResponse>> {
  return c.post<LoginResponse>("/api/v1/auth/totp/verify-challenge", {
    mfa_token: mfaToken,
    code,
  })
}

export async function disableTotp(
  c: Client,
  password: string,
): Promise<Result<void>> {
  return c.post("/api/v1/auth/totp/disable", { password })
}

export async function regenerateRecoveryCodes(
  c: Client,
): Promise<Result<RecoveryCodesStatus>> {
  return c.post<RecoveryCodesStatus>("/api/v1/auth/totp/recovery/regenerate")
}

export async function useRecoveryCode(
  c: Client,
  mfaToken: string,
  recoveryCode: string,
): Promise<Result<LoginResponse>> {
  return c.post<LoginResponse>("/api/v1/auth/totp/recovery", {
    mfa_token: mfaToken,
    recovery_code: recoveryCode,
  })
}

// ── WebAuthn ───────────────────────────────────────────────────

export async function beginWebAuthnRegistration(
  c: Client,
  nickname: string,
): Promise<Result<{ challengeId: ID; publicKey: Record<string, unknown> }>> {
  return c.post("/api/v1/auth/webauthn/register/begin", { nickname })
}

export async function completeWebAuthnRegistration(
  c: Client,
  challengeId: ID,
  credential: Record<string, unknown>,
): Promise<Result<{ credential: WebAuthnCredential }>> {
  return c.post("/api/v1/auth/webauthn/register/complete", {
    challenge_id: challengeId,
    credential,
  })
}

export async function beginWebAuthnAuth(
  c: Client,
  email: string,
): Promise<Result<{ challengeId: ID; publicKey: Record<string, unknown> }>> {
  return c.post("/api/v1/auth/webauthn/auth/begin", { email })
}

export async function completeWebAuthnAuth(
  c: Client,
  challengeId: ID,
  credential: Record<string, unknown>,
  rememberMe = false,
  fingerprint?: DeviceFingerprint,
): Promise<Result<LoginResponse>> {
  return c.post<LoginResponse>("/api/v1/auth/webauthn/auth/complete", {
    challenge_id: challengeId,
    credential,
    remember_me: rememberMe,
    device_fingerprint: fingerprint,
  })
}

export async function listWebAuthnCredentials(
  c: Client,
): Promise<Result<{ credentials: WebAuthnCredential[] }>> {
  return c.get("/api/v1/auth/webauthn/credentials")
}

export async function deleteWebAuthnCredential(
  c: Client,
  credentialId: ID,
): Promise<Result<void>> {
  return c.del(`/api/v1/auth/webauthn/credentials/${credentialId}`)
}

// ── Change Password ────────────────────────────────────────────

export async function changePassword(
  c: Client,
  currentPassword: string,
  newPassword: string,
): Promise<Result<void>> {
  return c.put("/api/v1/auth/password", {
    current_password: currentPassword,
    new_password: newPassword,
  })
}
