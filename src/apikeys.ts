import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, ApiKey, CreateApiKeyInput, CreateApiKeyResult } from "./types.js"

export async function createApiKey(c: Client, orgId: ID, input: CreateApiKeyInput): Promise<Result<CreateApiKeyResult>> { return c.post<CreateApiKeyResult>(c.orgPath(orgId, "/api-keys"), input) }
export async function listApiKeys(c: Client, orgId: ID): Promise<Result<ApiKey[]>> { return c.get<ApiKey[]>(c.orgPath(orgId, "/api-keys")) }
export async function revokeApiKey(c: Client, orgId: ID, keyId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/api-keys/${keyId}`)) }
