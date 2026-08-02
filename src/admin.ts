import { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, Organization, UpdateOrganizationInput, User, ListOptions, PaginatedResponse, OAuth2Client, CreateOAuth2ClientInput, AuditEvent, AuditQueryOptions } from "./types.js"

// ── Orgs ───────────────────────────────────────────────────────
export async function adminListOrganizations(c: Client, opts: ListOptions = {}): Promise<Result<PaginatedResponse<Organization>>> { return c.get(`/api/v1/admin/orgs${Client.listQuery(opts)}`) }
export async function adminGetOrganization(c: Client, orgId: ID): Promise<Result<Organization>> { return c.get<Organization>(`/api/v1/admin/orgs/${orgId}`) }
export async function adminUpdateOrganization(c: Client, orgId: ID, input: UpdateOrganizationInput): Promise<Result<Organization>> { return c.patch<Organization>(`/api/v1/admin/orgs/${orgId}`, input) }
export async function adminDeleteOrganization(c: Client, orgId: ID): Promise<Result<void>> { return c.del(`/api/v1/admin/orgs/${orgId}`) }
export async function adminListOrgUsers(c: Client, orgId: ID, opts: ListOptions = {}): Promise<Result<PaginatedResponse<User>>> { return c.get(`/api/v1/admin/orgs/${orgId}/users${Client.listQuery(opts)}`) }

// ── Users ──────────────────────────────────────────────────────
export async function adminListAllUsers(c: Client, opts: ListOptions = {}): Promise<Result<PaginatedResponse<User>>> { return c.get(`/api/v1/admin/users${Client.listQuery(opts)}`) }
export async function adminGetUser(c: Client, userId: ID): Promise<Result<User>> { return c.get<User>(`/api/v1/admin/users/${userId}`) }
export async function adminUpdateUser(c: Client, userId: ID, input: Record<string, unknown>): Promise<Result<User>> { return c.patch<User>(`/api/v1/admin/users/${userId}`, input) }
export async function adminDeleteUser(c: Client, userId: ID): Promise<Result<void>> { return c.del(`/api/v1/admin/users/${userId}`) }
export async function adminResetPassword(c: Client, userId: ID, newPassword: string): Promise<Result<void>> { return c.post(`/api/v1/admin/users/${userId}/reset-password`, { new_password: newPassword }) }
export async function adminUnlockUser(c: Client, userId: ID): Promise<Result<void>> { return c.post(`/api/v1/admin/users/${userId}/unlock`) }

// ── OAuth2 ─────────────────────────────────────────────────────
export async function adminListOAuth2Clients(c: Client): Promise<Result<OAuth2Client[]>> { return c.get<OAuth2Client[]>("/api/v1/admin/oauth2/clients") }
export async function adminCreateOAuth2Client(c: Client, input: CreateOAuth2ClientInput): Promise<Result<OAuth2Client>> { return c.post<OAuth2Client>("/api/v1/admin/oauth2/clients", input) }
export async function adminDeleteOAuth2Client(c: Client, clientId: ID): Promise<Result<void>> { return c.del(`/api/v1/admin/oauth2/clients/${clientId}`) }

// ── Audit ──────────────────────────────────────────────────────
export async function adminQueryAuditLogs(c: Client, opts: AuditQueryOptions = {}): Promise<Result<PaginatedResponse<AuditEvent>>> {
  let q = Client.listQuery(opts)
  if (opts.action) q += `&action=${encodeURIComponent(opts.action)}`
  if (opts.resourceType) q += `&resource_type=${encodeURIComponent(opts.resourceType)}`
  return c.get(`/api/v1/admin/audit-logs${q}`)
}

// ── Health ─────────────────────────────────────────────────────
export async function adminHealth(c: Client): Promise<Result<Record<string, unknown>>> { return c.get("/api/v1/admin/health") }
export async function health(c: Client): Promise<Result<Record<string, unknown>>> { return c.get("/healthz") }
