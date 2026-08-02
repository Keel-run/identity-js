import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, Webhook, CreateWebhookInput } from "./types.js"

export async function listWebhooks(c: Client, orgId: ID): Promise<Result<Webhook[]>> { return c.get<Webhook[]>(c.orgPath(orgId, "/webhooks")) }
export async function createWebhook(c: Client, orgId: ID, input: CreateWebhookInput): Promise<Result<Webhook>> { return c.post<Webhook>(c.orgPath(orgId, "/webhooks"), input) }
export async function deleteWebhook(c: Client, orgId: ID, webhookId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/webhooks/${webhookId}`)) }
export async function testWebhook(c: Client, orgId: ID, webhookId: ID): Promise<Result<void>> { return c.post(c.orgPath(orgId, `/webhooks/${webhookId}/test`)) }
