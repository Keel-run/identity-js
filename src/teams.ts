import { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, Team, CreateTeamInput, UpdateTeamInput, ListOptions, PaginatedResponse } from "./types.js"

export async function createTeam(c: Client, orgId: ID, input: CreateTeamInput): Promise<Result<Team>> { return c.post<Team>(c.orgPath(orgId, "/teams"), input) }
export async function getTeam(c: Client, orgId: ID, teamId: ID): Promise<Result<Team>> { return c.get<Team>(c.orgPath(orgId, `/teams/${teamId}`)) }
export async function listTeams(c: Client, orgId: ID, opts: ListOptions = {}): Promise<Result<PaginatedResponse<Team>>> { return c.get(c.orgPath(orgId, `/teams${Client.listQuery(opts)}`)) }
export async function updateTeam(c: Client, orgId: ID, teamId: ID, input: UpdateTeamInput): Promise<Result<Team>> { return c.patch<Team>(c.orgPath(orgId, `/teams/${teamId}`), input) }
export async function deleteTeam(c: Client, orgId: ID, teamId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/teams/${teamId}`)) }
export async function addTeamMember(c: Client, orgId: ID, teamId: ID, userId: ID, role: string): Promise<Result<void>> { return c.put(c.orgPath(orgId, `/teams/${teamId}/members/${userId}`), { role }) }
export async function removeTeamMember(c: Client, orgId: ID, teamId: ID, userId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/teams/${teamId}/members/${userId}`)) }
export async function assignTeamRole(c: Client, orgId: ID, teamId: ID, roleId: ID): Promise<Result<void>> { return c.post(c.orgPath(orgId, `/teams/${teamId}/roles`), { role_id: roleId }) }
