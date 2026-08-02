import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { TokenResponse, IntrospectResponse, UserInfoResponse, OidcDiscovery } from "./types.js"

export async function getOidcDiscovery(c: Client): Promise<Result<OidcDiscovery>> { return c.get<OidcDiscovery>("/.well-known/openid-configuration") }
export async function getJwks(c: Client): Promise<Result<Record<string, unknown>>> { return c.get("/.well-known/jwks.json") }
export async function exchangeCode(c: Client, code: string, redirectUri: string, codeVerifier?: string): Promise<Result<TokenResponse>> { const body: Record<string, string> = { grant_type: "authorization_code", code, redirect_uri: redirectUri }; if (codeVerifier) body.code_verifier = codeVerifier; return c.post<TokenResponse>("/oauth2/token", body) }
export async function clientCredentials(c: Client, clientId: string, clientSecret: string, scopes?: string[]): Promise<Result<TokenResponse>> { const body: Record<string, unknown> = { grant_type: "client_credentials", client_id: clientId, client_secret: clientSecret }; if (scopes?.length) body.scope = scopes; return c.post<TokenResponse>("/oauth2/token", body) }
export async function refreshToken(c: Client, refreshToken: string): Promise<Result<TokenResponse>> { return c.post<TokenResponse>("/oauth2/token", { grant_type: "refresh_token", refresh_token: refreshToken }) }
export async function introspectToken(c: Client, token: string): Promise<Result<IntrospectResponse>> { return c.post<IntrospectResponse>("/oauth2/introspect", { token }) }
export async function revokeToken(c: Client, token: string): Promise<Result<void>> { return c.post("/oauth2/revoke", { token }) }
export async function getUserInfo(c: Client): Promise<Result<UserInfoResponse>> { return c.get<UserInfoResponse>("/oauth2/userinfo") }
export function buildAuthorizationUrl(c: Client, params: URLSearchParams): string { return `${c.baseURL}/oauth2/authorize?${params.toString()}` }
