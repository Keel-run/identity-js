// ── Shared primitives ──────────────────────────────────────────

/** A UUIDv7 identifier string. */
export type ID = string

/** Pagination parameters for list endpoints. */
export interface ListOptions {
  page?: number // 1-based, default 1
  perPage?: number // items per page, default 50, max 200
}

/** Wrapper for paginated API responses. */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

// ── Organization ───────────────────────────────────────────────

export interface Organization {
  id: ID
  name: string
  slug: string
  displayName: string
  billingEmail?: string
  metadata?: Record<string, unknown>
  settings: OrganizationSettings
  createdAt: string // ISO 8601
  updatedAt: string
}

export interface OrganizationSettings {
  passwordPolicy: PasswordPolicy
  sessionTimeoutMinutes: number
  mfaRequired: boolean
  ssoOnly: boolean
  allowedIpRanges?: string[]
  requireEmailVerification: boolean
}

export interface PasswordPolicy {
  minLength: number
  maxLength: number
  requireUppercase: boolean
  requireLowercase: boolean
  requireNumber: boolean
  requireSpecial: boolean
  maxRepeatedChars: number
}

export interface CreateOrganizationInput {
  name: string
  slug?: string
  displayName?: string
  billingEmail?: string
}

export interface UpdateOrganizationInput {
  displayName?: string
  settings?: Partial<OrganizationSettings>
}

// ── User ───────────────────────────────────────────────────────

export interface User {
  id: ID
  orgId: ID
  email: string
  username?: string
  displayName?: string
  avatarUrl?: string
  locale: string
  timezone: string
  emailVerified: boolean
  mfaEnabled: boolean
  mfaMethods: string[]
  roles?: string[]
  teams?: TeamMembership[]
  disabled: boolean
  metadata?: Record<string, unknown>
  createdAt: string
  updatedAt: string
}

export interface TeamMembership {
  id: string
  name: string
  role: string
}

export interface CreateUserInput {
  email: string
  displayName?: string
  roles?: string[]
  teams?: TeamAssignmentInput[]
  sendInvite?: boolean
}

export interface TeamAssignmentInput {
  teamId: ID
  role: string
}

export interface UpdateUserInput {
  displayName?: string
  disabled?: boolean
}

// ── Session ────────────────────────────────────────────────────

export interface Session {
  id: ID
  expiresAt: string
  rememberMe: boolean
}

// ── Device ─────────────────────────────────────────────────────

export interface DeviceFingerprint {
  userAgent?: string
  platform?: string
  screenResolution?: string
  timezone?: string
  language?: string
  canvasHash?: string
  webglHash?: string
}

export interface Device {
  id: ID
  name: string
  deviceType: string
  os: string
  browser: string
  trusted: boolean
  lastIp: string
  lastSeenAt: string
  createdAt: string
}

// ── Team ───────────────────────────────────────────────────────

export interface Team {
  id: ID
  name: string
  description?: string
  members?: TeamMember[]
  roles?: string[]
  createdAt: string
  updatedAt: string
}

export interface TeamMember {
  userId: ID
  email: string
  role: string
}

export interface CreateTeamInput {
  name: string
  description?: string
}

export interface UpdateTeamInput {
  name?: string
  description?: string
}

// ── Roles & Permissions ────────────────────────────────────────

export interface Role {
  id: ID
  name: string
  description?: string
  permissions?: string[]
  isSystem?: boolean
  createdAt: string
}

export interface Permission {
  id: ID
  permission: string
  description: string
}

export interface CreateRoleInput {
  name: string
  description?: string
  permissions: string[]
}

export interface PermissionChanges {
  add?: string[]
  remove?: string[]
}

export interface UpdateRoleInput {
  permissions?: PermissionChanges
}

export interface CheckPermissionResult {
  granted: boolean
  via?: unknown
}

// ── API Key ────────────────────────────────────────────────────

export interface ApiKey {
  id: ID
  name: string
  keyPrefix: string
  permissions?: string[]
  ipWhitelist?: string[]
  lastUsedAt?: string
  expiresAt?: string
  createdAt: string
}

export interface CreateApiKeyInput {
  name: string
  permissions?: string[]
  expiresInDays?: number
  ipWhitelist?: string[]
}

/** Only returned once at creation time. The full key is never shown again. */
export interface CreateApiKeyResult {
  id: ID
  name: string
  key: string
  keyPrefix: string
  createdAt: string
}

// ── Secret ─────────────────────────────────────────────────────

export interface Secret {
  id: ID
  name: string
  description?: string
  value?: string // only returned on explicit read
  version: number
  tags?: Record<string, unknown>
  createdBy?: ID
  createdAt: string
  updatedAt: string
}

export interface CreateSecretInput {
  name: string
  value: string
  description?: string
  tags?: Record<string, unknown>
}

export interface UpdateSecretInput {
  value?: string
}

export interface SecretVersion {
  version: number
  createdBy: ID
  createdAt: string
}

export interface ServiceCredential {
  id: ID
  serviceType: string
  serviceInstanceId: string
  identifier: string
  connectionString?: string
  password?: string
  rotationSchedule?: string
  nextRotationAt?: string
}

export interface CreateServiceCredentialInput {
  serviceType: string
  serviceInstanceId: string
  identifier?: string
  host?: string
  port?: number
  databaseName?: string
  rotationSchedule?: string
}

export interface RotateServiceCredentialResult {
  newPassword: string
  nextRotationAt: string
}

// ── SSO ────────────────────────────────────────────────────────

export interface SsoProvider {
  id: ID
  name: string
  providerType: "saml" | "oidc"
  enabled: boolean
  idpMetadataUrl?: string
  oidcIssuerUrl?: string
  oidcClientId?: string
  oidcScopes?: string[]
  attributeMapping?: SsoAttributeMapping
  jitProvisioning: boolean
  createdAt: string
}

export interface SsoAttributeMapping {
  email?: string
  displayName?: string
  groups?: string
}

export interface CreateSamlProviderInput {
  name: string
  providerType: "saml"
  idpMetadataUrl: string
  attributeMapping?: SsoAttributeMapping
  jitProvisioning?: boolean
}

export interface CreateOidcProviderInput {
  name: string
  providerType: "oidc"
  oidcIssuerUrl: string
  oidcClientId: string
  oidcClientSecret: string
  oidcScopes?: string[]
}

// ── OAuth2 ─────────────────────────────────────────────────────

export interface OAuth2Client {
  id: ID
  name: string
  clientId: string
  clientSecret?: string
  redirectUris: string[]
  grantTypes: string[]
  scopes: string[]
  public: boolean
  createdAt: string
}

export interface CreateOAuth2ClientInput {
  name: string
  redirectUris: string[]
  grantTypes?: string[]
  scopes?: string[]
  public?: boolean
}

export interface TokenResponse {
  accessToken: string
  tokenType: string
  expiresIn: number
  refreshToken?: string
  scope?: string
  idToken?: string
}

export interface IntrospectResponse {
  active: boolean
  scope?: string
  clientId?: string
  sub?: string
  orgId?: string
  tokenType?: string
  exp?: number
  iat?: number
  permissions?: string[]
}

export interface UserInfoResponse {
  sub: string
  email?: string
  emailVerified: boolean
  name?: string
  picture?: string
  locale?: string
  zoneinfo?: string
  orgId?: string
  orgSlug?: string
}

export interface OidcDiscovery {
  issuer: string
  authorizationEndpoint: string
  tokenEndpoint: string
  userinfoEndpoint: string
  jwksUri: string
  scopesSupported: string[]
  responseTypesSupported: string[]
  grantTypesSupported: string[]
  subjectTypesSupported: string[]
  idTokenSigningAlgValuesSupported: string[]
  tokenEndpointAuthMethodsSupported: string[]
  codeChallengeMethodsSupported: string[]
}

// ── TOTP ───────────────────────────────────────────────────────

export interface TotpEnrollment {
  totpId: ID
  secret: string
  qrCodeUri: string
  recoveryCodes: string[]
}

export interface RecoveryCodesStatus {
  remaining: number
  codes: string[]
}

// ── WebAuthn ───────────────────────────────────────────────────

export interface WebAuthnCredential {
  id: ID
  nickname?: string
  authenticatorName: string
  transports?: string[]
  backupEligible: boolean
  lastUsedAt?: string
  createdAt: string
}

// ── Audit ──────────────────────────────────────────────────────

export interface AuditEvent {
  id: ID
  actor: AuditActor
  action: string
  resource: AuditResource
  ipAddress?: string
  success: boolean
  changes?: Record<string, unknown>
  createdAt: string
}

export interface AuditActor {
  id: ID
  type: string
  email?: string
}

export interface AuditResource {
  type: string
  id: ID
}

export interface AuditQueryOptions extends ListOptions {
  action?: string
  resourceType?: string
  resourceId?: ID
  actorId?: ID
  success?: boolean
  from?: string // ISO 8601
  to?: string // ISO 8601
}

// ── Webhook ────────────────────────────────────────────────────

export interface Webhook {
  id: ID
  url: string
  events: string[]
  secret?: string
  enabled: boolean
  createdAt: string
}

export interface CreateWebhookInput {
  url: string
  events: string[]
  secret?: string
  enabled?: boolean
}

// ── Auth request/response types ────────────────────────────────

export interface RegisterRequest {
  orgName: string
  orgSlug?: string
  email: string
  password: string
  displayName?: string
  locale?: string
}

export interface RegisterResponse {
  org: Organization
  user: User
  message: string
}

export interface LoginRequest {
  email: string
  password: string
  rememberMe?: boolean
  deviceFingerprint?: DeviceFingerprint
}

export interface LoginResponse {
  status: string
  user?: User
  session?: Session
  device?: LoginDeviceInfo
  warning?: string
}

export interface LoginDeviceInfo {
  id: ID
  recognized: boolean
  trusted: boolean
}

export interface RefreshSessionResponse {
  session: {
    id: ID
    expiresAt: string
    rotated: boolean
  }
}

// ── MFA ────────────────────────────────────────────────────────

/**
 * Extracted from an ApiError when an MFA challenge is required.
 * The API returns HTTP 200 with a special error body for MFA.
 */
export interface MfaChallenge {
  mfaToken: string
  mfaMethods: string[]
}

// ── Serialisation helpers ──────────────────────────────────────

/** Keys in API responses use snake_case. We handle this in the client. */
export type ApiResponse<T> = T
