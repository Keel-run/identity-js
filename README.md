# Keel Identity — TypeScript SDK

Production-ready TypeScript client for the [Keel Identity](https://github.com/Keel-run/identity) IAM service. Every API method returns a **Go-style `[data, error]` tuple** — exact one element is non-null, and TypeScript narrows the type automatically when you check `if (err)`.

```ts
import { Client, login } from "@Keel-run/identity-js"

const client = new Client({
  baseURL: "https://identity.keel.ph",
  auth: { type: "apiKey", key: "keel_key_abc123..." },
})

const [resp, err] = await login(client, {
  email: "user@example.com",
  password: "Str0ng!P@ssw0rd",
})

if (err) {
  console.error(err.toString()) // [unauthorized] invalid email or password
  return
}

// TypeScript knows resp is non-null here
console.log(resp.user.email) // string
```

## Installation

```bash
pnpm add @Keel-run/identity-js
```

Requires TypeScript 5+ or Node.js with ESM support (the package is `"type": "module"`).

## Authentication

### API Key

```ts
const client = new Client({
  baseURL: "https://identity.keel.ph",
  auth: { type: "apiKey", key: "keel_key_abc123..." },
})
```

### JWT Access Token

```ts
const client = new Client({
  baseURL: "https://identity.keel.ph",
  auth: { type: "accessToken", token: "eyJhbGciOiJFZERTQSIs..." },
})
```

### Session Cookie

```ts
const client = new Client({
  baseURL: "https://identity.keel.ph",
  auth: { type: "sessionToken", token: "keel_ses_abc123..." },
})
```

### Admin API Key

```ts
const client = new Client({
  baseURL: "https://identity.keel.ph",
  auth: { type: "apiKey", key: "keel_key_..." },
  adminApiKey: "your-admin-secret",
})
```

## Error Handling

Every method returns `Result<T>` — a tuple `[T, null] | [null, ApiError]`:

```ts
const [user, err] = await getCurrentUser(client)
if (err) {
  switch (err.code) {
    case "not_found":     /* 404 */ break
    case "unauthorized":  /* 401 */ break
    case "forbidden":     /* 403 */ break
    case "conflict":      /* 409 */ break
    case "rate_limited":  /* 429 */ break
    case "mfa_required":  /* MFA challenge */ break
    default:
      console.error(err.statusCode, err.message, err.details)
  }
}
```

MFA challenges return `"mfa_required"` with a `mfa_token` in `err.details`:

```ts
if (err?.code === "mfa_required") {
  const mfaToken = err.details.mfaToken as string
  const methods = err.details.mfaMethods as string[]
  const [resp, _] = await verifyTotpChallenge(client, mfaToken, "123456")
}
```

## API Reference

### Auth

```ts
// Register (creates org + user)
const [resp, err] = await register(client, {
  orgName: "Acme Corp",
  email: "admin@example.com",
  password: "Str0ng!P@ssw0rd",
})

// Login
const [resp, err] = await login(client, {
  email: "user@example.com",
  password: "...",
  rememberMe: true,
})

// Logout
await logout(client)
await logoutAll(client)

// Email verification
const [{ verified }, err] = await verifyEmail(client, "token")

// Password reset
await forgotPassword(client, "user@example.com")
await resetPassword(client, "token", "new-password")

// TOTP
const [enroll, err] = await enrollTotp(client)
await verifyTotpEnrollment(client, enroll.totpId, "123456")
await disableTotp(client, "current-password")

// WebAuthn
const [pk, err] = await beginWebAuthnRegistration(client, "my-yubikey")
// ... browser navigator.credentials.create() ...
await completeWebAuthnRegistration(client, challengeId, credential)
```

### Organizations

```ts
const [org, err] = await createOrganization(client, { name: "My Org", slug: "my-org" })
const [org, err] = await getOrganization(client, "org-id")
const [resp, err] = await listOrganizations(client, { page: 1, perPage: 50 })
const [orgs, err] = await listAllOrganizations(client) // auto-paginate
await updateOrganization(client, "org-id", { displayName: "New Name" })
await deleteOrganization(client, "org-id")
```

### Users

```ts
const [{ user }, err] = await createUser(client, orgId, {
  email: "dev@example.com",
  sendInvite: true,
})
const [user, err] = await getCurrentUser(client)
const [user, err] = await getUser(client, orgId, userId)
const [resp, err] = await listUsers(client, orgId, { page: 1 })
const [users, err] = await listAllUsers(client, orgId)
await updateUser(client, orgId, userId, { displayName: "New Name" })
await deleteUser(client, orgId, userId)
await changePassword(client, "old", "new")
```

### Teams

```ts
const [team, err] = await createTeam(client, orgId, { name: "Engineering" })
await addTeamMember(client, orgId, teamId, userId, "member")
await removeTeamMember(client, orgId, teamId, userId)
await assignTeamRole(client, orgId, teamId, roleId)
await deleteTeam(client, orgId, teamId)
```

### Roles & Permissions

```ts
const [role, err] = await createRole(client, orgId, {
  name: "auditor",
  permissions: ["read:audit_logs"],
})
const [roles, err] = await listRoles(client, orgId)
await assignRoleToUser(client, orgId, userId, roleId)
await removeRoleFromUser(client, orgId, userId, roleId)
const [perms, err] = await listPermissions(client)
const [{ granted }, err] = await checkPermission(client, orgId, userId, "read:secrets")
```

### Secrets

```ts
const [secret, err] = await createSecret(client, orgId, {
  name: "DATABASE_URL",
  value: "postgres://...",
})
const [secret, err] = await getSecret(client, orgId, secretId)
const [secret, err] = await getSecretByName(client, orgId, "DATABASE_URL")
const [versions, err] = await listSecretVersions(client, orgId, secretId)
await updateSecret(client, orgId, secretId, { value: "new-value" })
await deleteSecret(client, orgId, secretId)
```

### API Keys

```ts
const [key, err] = await createApiKey(client, orgId, {
  name: "CI/CD",
  permissions: ["read:secrets"],
  expiresInDays: 90,
})
console.log(key.key) // only time the full key is shown!
const [keys, err] = await listApiKeys(client, orgId)
await revokeApiKey(client, orgId, keyId)
```

### SSO

```ts
const [saml, err] = await createSamlProvider(client, orgId, {
  name: "Okta",
  providerType: "saml",
  idpMetadataUrl: "https://okta.example.com/app/metadata",
})
const [oidc, err] = await createOidcProvider(client, orgId, {
  name: "Google",
  providerType: "oidc",
  oidcIssuerUrl: "https://accounts.google.com",
  oidcClientId: "...",
  oidcClientSecret: "...",
})
const url = buildSsoLoginUrl(client, providerId)
```

### OAuth2 / OIDC

```ts
const [discovery, err] = await getOidcDiscovery(client)
const url = buildAuthorizationUrl(client, new URLSearchParams({
  client_id: "...",
  redirect_uri: "...",
  response_type: "code",
}))
const [tokens, err] = await exchangeCode(client, code, redirectUri)
const [tokens, err] = await clientCredentials(client, id, secret, ["read:users"])
const [tokens, err] = await refreshToken(client, refreshToken)
const [intro, err] = await introspectToken(client, accessToken)
const [userInfo, err] = await getUserInfo(client)
```

### Audit Logs

```ts
const [resp, err] = await queryAuditLogs(client, orgId, {
  action: "user.login",
  success: false,
})
const [events, err] = await queryAllAuditLogs(client, orgId, {
  resourceType: "secret",
})
```

### Admin

```ts
const [orgs, err] = await adminListOrganizations(client)
const [user, err] = await adminGetUser(client, userId)
await adminResetPassword(client, userId, "temp-pass")
await adminUnlockUser(client, userId)
const [health, err] = await health(client)
```

## Organization Scoping

Set a default org ID to avoid passing it on every call:

```ts
client.setOrgId("org-uuid-here")
const [user, err] = await getUser(client, "", userId) // uses default
```

## Advanced

### Custom HTTP client

```ts
const client = new Client({
  baseURL: "https://identity.keel.ph",
  auth: { type: "apiKey", key: "..." },
  timeout: 10_000,  // ms
  retryMax: 3,
})
```

The SDK uses the global `fetch` API — no polyfills needed in Node 18+.

### `attempt()` helper

Wrap any promise to convert thrown errors into `Result<T>`:

```ts
import { attempt } from "@Keel-run/identity-js"

const [user, err] = await attempt(fetchUserFromDb(id))
```

### `ok()` / `err()` constructors

Build results manually for custom logic:

```ts
import { ok, err, notFound } from "@Keel-run/identity-js"

function findUser(id: string): Result<User> {
  const user = db.get(id)
  return user ? ok(user) : err(notFound("user", id))
}
```

## Project Structure

```
src/
├── index.ts          # Barrel exports
├── client.ts         # HTTP client with auth, retry, error parsing
├── result.ts         # Result<T> type + ok/err/attempt helpers
├── errors.ts         # ApiError class, parseApiError, sentinel ctors
├── types.ts          # All request/response types
├── auth.ts           # Auth endpoints (register, login, MFA, WebAuthn)
├── orgs.ts           # Organization CRUD
├── users.ts          # User management
├── teams.ts          # Team management
├── roles.ts          # Roles & permissions
├── secrets.ts        # Secrets & service credentials
├── apikeys.ts        # API key management
├── devices.ts        # Device recognition & trust
├── sso.ts            # SAML & OIDC federation
├── oauth2.ts         # OAuth2 / OIDC
├── audit.ts          # Audit log queries
├── webhooks.ts       # Outbound webhooks
└── admin.ts          # Cross-tenant admin operations
```

## License

Proprietary — Keel Platform. All rights reserved.
