import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, SsoProvider, CreateSamlProviderInput, CreateOidcProviderInput } from "./types.js"

export async function createSamlProvider(c: Client, orgId: ID, input: CreateSamlProviderInput): Promise<Result<SsoProvider>> { return c.post<SsoProvider>(c.orgPath(orgId, "/sso/providers"), input) }
export async function createOidcProvider(c: Client, orgId: ID, input: CreateOidcProviderInput): Promise<Result<SsoProvider>> { return c.post<SsoProvider>(c.orgPath(orgId, "/sso/providers"), input) }
export async function getSsoProvider(c: Client, orgId: ID, providerId: ID): Promise<Result<SsoProvider>> { return c.get<SsoProvider>(c.orgPath(orgId, `/sso/providers/${providerId}`)) }
export async function listSsoProviders(c: Client, orgId: ID): Promise<Result<SsoProvider[]>> { return c.get<SsoProvider[]>(c.orgPath(orgId, "/sso/providers")) }
export async function updateSsoProvider(c: Client, orgId: ID, providerId: ID, input: Record<string, unknown>): Promise<Result<SsoProvider>> { return c.patch<SsoProvider>(c.orgPath(orgId, `/sso/providers/${providerId}`), input) }
export async function deleteSsoProvider(c: Client, orgId: ID, providerId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/sso/providers/${providerId}`)) }
export async function getSamlMetadata(c: Client, providerId: ID): Promise<Result<{ metadata: string }>> { return c.get(`/api/v1/auth/sso/${providerId}/metadata`) }
export function buildSsoLoginUrl(c: Client, providerId: ID): string { return `${c.baseURL}/api/v1/auth/sso/${providerId}/login` }
