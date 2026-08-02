// ── Keel Identity — TypeScript SDK ─────────────────────────────
//
// Go-style [data, error] tuples for every API endpoint.
//
// @example
//   import { Client, login } from "@Keel-run/identity-js"
//   const c = new Client({ baseURL: "https://identity.keel.ph", auth: { type: "apiKey", key: "keel_key_..." } })
//   const [resp, err] = await login(c, { email: "...", password: "..." })
//   if (err) { console.error(err) }
//   console.log(resp.user)

// ── Client ─────────────────────────────────────────────────────
export { Client } from "./client.js"
export type { AuthMethod, ClientOptions } from "./client.js"

// ── Result ─────────────────────────────────────────────────────
export { ok, err, attempt } from "./result.js"
export type { Result } from "./result.js"

// ── Errors ─────────────────────────────────────────────────────
export { ApiError, parseApiError, notFound, unauthorized, forbidden, conflict, validationError, rateLimited } from "./errors.js"
export type { ErrorCode } from "./errors.js"

// ── Types ──────────────────────────────────────────────────────
export type {
  ID,
  ListOptions,
  PaginatedResponse,
  Organization,
  OrganizationSettings,
  PasswordPolicy,
  CreateOrganizationInput,
  UpdateOrganizationInput,
  User,
  TeamMembership,
  CreateUserInput,
  TeamAssignmentInput,
  UpdateUserInput,
  Session,
  DeviceFingerprint,
  Device,
  Team,
  TeamMember,
  CreateTeamInput,
  UpdateTeamInput,
  Role,
  Permission,
  CreateRoleInput,
  PermissionChanges,
  UpdateRoleInput,
  CheckPermissionResult,
  ApiKey,
  CreateApiKeyInput,
  CreateApiKeyResult,
  Secret,
  CreateSecretInput,
  UpdateSecretInput,
  SecretVersion,
  ServiceCredential,
  CreateServiceCredentialInput,
  RotateServiceCredentialResult,
  SsoProvider,
  SsoAttributeMapping,
  CreateSamlProviderInput,
  CreateOidcProviderInput,
  OAuth2Client,
  CreateOAuth2ClientInput,
  TokenResponse,
  IntrospectResponse,
  UserInfoResponse,
  OidcDiscovery,
  TotpEnrollment,
  RecoveryCodesStatus,
  WebAuthnCredential,
  AuditEvent,
  AuditActor,
  AuditResource,
  AuditQueryOptions,
  Webhook,
  CreateWebhookInput,
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  LoginDeviceInfo,
  RefreshSessionResponse,
  MfaChallenge,
} from "./types.js"

// ── Auth ───────────────────────────────────────────────────────
export {
  register,
  login,
  logout,
  logoutAll,
  refreshSession,
  verifyEmail,
  forgotPassword,
  resetPassword,
  enrollTotp,
  verifyTotpEnrollment,
  verifyTotpChallenge,
  disableTotp,
  regenerateRecoveryCodes,
  useRecoveryCode,
  beginWebAuthnRegistration,
  completeWebAuthnRegistration,
  beginWebAuthnAuth,
  completeWebAuthnAuth,
  listWebAuthnCredentials,
  deleteWebAuthnCredential,
  changePassword,
} from "./auth.js"

// ── Orgs ───────────────────────────────────────────────────────
export {
  createOrganization,
  getOrganization,
  listOrganizations,
  listAllOrganizations,
  updateOrganization,
  deleteOrganization,
} from "./orgs.js"

// ── Users ──────────────────────────────────────────────────────
export {
  createUser,
  getUser,
  getCurrentUser,
  listUsers,
  listAllUsers,
  updateUser,
  updateCurrentUser,
  deleteUser,
} from "./users.js"

// ── Teams ──────────────────────────────────────────────────────
export {
  createTeam,
  getTeam,
  listTeams,
  updateTeam,
  deleteTeam,
  addTeamMember,
  removeTeamMember,
  assignTeamRole,
} from "./teams.js"

// ── Roles ──────────────────────────────────────────────────────
export {
  createRole,
  getRole,
  listRoles,
  updateRole,
  deleteRole,
  assignRoleToUser,
  removeRoleFromUser,
  listPermissions,
  checkPermission,
} from "./roles.js"

// ── Secrets ────────────────────────────────────────────────────
export {
  createSecret,
  getSecret,
  getSecretByName,
  listSecrets,
  updateSecret,
  deleteSecret,
  listSecretVersions,
  getSecretVersion,
  createServiceCredential,
  getServiceCredential,
  listServiceCredentials,
  rotateServiceCredential,
  deleteServiceCredential,
} from "./secrets.js"

// ── API Keys ───────────────────────────────────────────────────
export { createApiKey, listApiKeys, revokeApiKey } from "./apikeys.js"

// ── Devices ────────────────────────────────────────────────────
export { listDevices, renameDevice, trustDevice, revokeDevice } from "./devices.js"

// ── SSO ────────────────────────────────────────────────────────
export {
  createSamlProvider,
  createOidcProvider,
  getSsoProvider,
  listSsoProviders,
  updateSsoProvider,
  deleteSsoProvider,
  getSamlMetadata,
  buildSsoLoginUrl,
} from "./sso.js"

// ── OAuth2 ─────────────────────────────────────────────────────
export {
  getOidcDiscovery,
  getJwks,
  exchangeCode,
  clientCredentials,
  refreshToken,
  introspectToken,
  revokeToken,
  getUserInfo,
  buildAuthorizationUrl,
} from "./oauth2.js"

// ── Audit ──────────────────────────────────────────────────────
export { queryAuditLogs, queryAllAuditLogs } from "./audit.js"

// ── Webhooks ───────────────────────────────────────────────────
export { listWebhooks, createWebhook, deleteWebhook, testWebhook } from "./webhooks.js"

// ── Admin ──────────────────────────────────────────────────────
export {
  adminListOrganizations,
  adminGetOrganization,
  adminUpdateOrganization,
  adminDeleteOrganization,
  adminListOrgUsers,
  adminListAllUsers,
  adminGetUser,
  adminUpdateUser,
  adminDeleteUser,
  adminResetPassword,
  adminUnlockUser,
  adminListOAuth2Clients,
  adminCreateOAuth2Client,
  adminDeleteOAuth2Client,
  adminQueryAuditLogs,
  adminHealth,
  health,
} from "./admin.js"
