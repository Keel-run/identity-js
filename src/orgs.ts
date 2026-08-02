import { Client } from "./client.js"
import type { Result } from "./result.js"
import type {
  ID,
  Organization,
  CreateOrganizationInput,
  UpdateOrganizationInput,
  ListOptions,
  PaginatedResponse,
} from "./types.js"

// ── Create ─────────────────────────────────────────────────────

export async function createOrganization(
  c: Client,
  input: CreateOrganizationInput,
): Promise<Result<Organization>> {
  return c.post<Organization>("/api/v1/orgs", input)
}

// ── Get ────────────────────────────────────────────────────────

export async function getOrganization(
  c: Client,
  orgId: ID,
): Promise<Result<Organization>> {
  const id = orgId || c.getOrgId()
  return c.get<Organization>(`/api/v1/orgs/${id}`)
}

// ── List ───────────────────────────────────────────────────────

export async function listOrganizations(
  c: Client,
  opts: ListOptions = {},
): Promise<Result<PaginatedResponse<Organization>>> {
  return c.get<PaginatedResponse<Organization>>(
    `/api/v1/orgs${Client.listQuery(opts)}`,
  )
}

export async function listAllOrganizations(
  c: Client,
): Promise<Result<Organization[]>> {
  const all: Organization[] = []
  let page = 1
  while (true) {
    const [resp, err] = await listOrganizations(c, { page, perPage: 200 })
    if (err) return [null, err]
    all.push(...(resp?.data ?? []))
    if (!resp || all.length >= resp.total || (resp.data?.length ?? 0) === 0) break
    page++
  }
  return [all, null]
}

// ── Update ─────────────────────────────────────────────────────

export async function updateOrganization(
  c: Client,
  orgId: ID,
  input: UpdateOrganizationInput,
): Promise<Result<Organization>> {
  const id = orgId || c.getOrgId()
  return c.patch<Organization>(`/api/v1/orgs/${id}`, input)
}

// ── Delete ─────────────────────────────────────────────────────

export async function deleteOrganization(
  c: Client,
  orgId: ID,
): Promise<Result<void>> {
  const id = orgId || c.getOrgId()
  return c.del(`/api/v1/orgs/${id}`)
}
