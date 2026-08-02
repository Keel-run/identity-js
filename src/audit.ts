import { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, AuditEvent, AuditQueryOptions, PaginatedResponse } from "./types.js"

function auditQuery(opts: AuditQueryOptions = {}): string {
  let q = Client.listQuery(opts)
  if (opts.action) q += `&action=${encodeURIComponent(opts.action)}`
  if (opts.resourceType) q += `&resource_type=${encodeURIComponent(opts.resourceType)}`
  if (opts.resourceId) q += `&resource_id=${opts.resourceId}`
  if (opts.actorId) q += `&actor_id=${opts.actorId}`
  if (opts.success !== undefined) q += `&success=${opts.success}`
  if (opts.from) q += `&from=${opts.from}`
  if (opts.to) q += `&to=${opts.to}`
  return q
}

export async function queryAuditLogs(c: Client, orgId: ID, opts: AuditQueryOptions = {}): Promise<Result<PaginatedResponse<AuditEvent>>> {
  return c.get<PaginatedResponse<AuditEvent>>(c.orgPath(orgId, `/audit-logs${auditQuery(opts)}`))
}

export async function queryAllAuditLogs(c: Client, orgId: ID, opts: AuditQueryOptions = {}): Promise<Result<AuditEvent[]>> {
  const all: AuditEvent[] = []
  let page = 1
  while (true) {
    const [resp, error] = await queryAuditLogs(c, orgId, { ...opts, page, perPage: 200 })
    if (error) return [null, error]
    all.push(...(resp?.data ?? []))
    if (!resp || all.length >= resp.total || (resp.data?.length ?? 0) === 0) break
    page++
  }
  return [all, null] as const
}
