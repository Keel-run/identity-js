import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, Role, Permission, CreateRoleInput, UpdateRoleInput, CheckPermissionResult } from "./types.js"

export async function createRole(c: Client, orgId: ID, input: CreateRoleInput): Promise<Result<Role>> { return c.post<Role>(c.orgPath(orgId, "/roles"), input) }
export async function getRole(c: Client, orgId: ID, roleId: ID): Promise<Result<Role>> { return c.get<Role>(c.orgPath(orgId, `/roles/${roleId}`)) }
export async function listRoles(c: Client, orgId: ID): Promise<Result<Role[]>> { return c.get<Role[]>(c.orgPath(orgId, "/roles")) }
export async function updateRole(c: Client, orgId: ID, roleId: ID, input: UpdateRoleInput): Promise<Result<Role>> { return c.patch<Role>(c.orgPath(orgId, `/roles/${roleId}`), input) }
export async function deleteRole(c: Client, orgId: ID, roleId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/roles/${roleId}`)) }
export async function assignRoleToUser(c: Client, orgId: ID, userId: ID, roleId: ID): Promise<Result<void>> { return c.post(c.orgPath(orgId, `/users/${userId}/roles`), { role_id: roleId }) }
export async function removeRoleFromUser(c: Client, orgId: ID, userId: ID, roleId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/users/${userId}/roles/${roleId}`)) }
export async function listPermissions(c: Client): Promise<Result<Permission[]>> { return c.get<Permission[]>("/api/v1/permissions") }
export async function checkPermission(c: Client, orgId: ID, userId: ID, permission: string): Promise<Result<CheckPermissionResult>> { return c.post<CheckPermissionResult>(c.orgPath(orgId, "/check-permission"), { user_id: userId, permission }) }
