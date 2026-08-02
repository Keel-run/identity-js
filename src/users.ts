import { Client } from "./client.js"
import type { Result } from "./result.js"
import type {
  ID,
  User,
  CreateUserInput,
  UpdateUserInput,
  ListOptions,
  PaginatedResponse,
} from "./types.js"

// ── Create ─────────────────────────────────────────────────────

export async function createUser(
  c: Client,
  orgId: ID,
  input: CreateUserInput,
): Promise<Result<{ user: User; message?: string }>> {
  return c.post(c.orgPath(orgId, "/users"), input)
}

// ── Get ────────────────────────────────────────────────────────

export async function getUser(
  c: Client,
  orgId: ID,
  userId: ID,
): Promise<Result<User>> {
  return c.get<User>(c.orgPath(orgId, `/users/${userId}`))
}

export async function getCurrentUser(c: Client): Promise<Result<User>> {
  return c.get<User>("/api/v1/users/me")
}

// ── List ───────────────────────────────────────────────────────

export async function listUsers(
  c: Client,
  orgId: ID,
  opts: ListOptions = {},
): Promise<Result<PaginatedResponse<User>>> {
  return c.get(c.orgPath(orgId, `/users${Client.listQuery(opts)}`))
}

export async function listAllUsers(
  c: Client,
  orgId: ID,
): Promise<Result<User[]>> {
  const all: User[] = []
  let page = 1
  while (true) {
    const [resp, error] = await listUsers(c, orgId, { page, perPage: 200 })
    if (error) return [null, error]
    all.push(...(resp?.data ?? []))
    if (!resp || all.length >= resp.total || (resp.data?.length ?? 0) === 0) break
    page++
  }
  return [all, null] as const
}

// ── Update ─────────────────────────────────────────────────────

export async function updateUser(
  c: Client,
  orgId: ID,
  userId: ID,
  input: UpdateUserInput,
): Promise<Result<User>> {
  return c.patch<User>(c.orgPath(orgId, `/users/${userId}`), input)
}

export async function updateCurrentUser(
  c: Client,
  input: UpdateUserInput,
): Promise<Result<User>> {
  return c.put<User>("/api/v1/users/me", input)
}

// ── Delete ─────────────────────────────────────────────────────

export async function deleteUser(
  c: Client,
  orgId: ID,
  userId: ID,
): Promise<Result<void>> {
  return c.del(c.orgPath(orgId, `/users/${userId}`))
}
