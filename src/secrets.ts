import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, Secret, CreateSecretInput, UpdateSecretInput, SecretVersion, ServiceCredential, CreateServiceCredentialInput, RotateServiceCredentialResult } from "./types.js"

export async function createSecret(c: Client, orgId: ID, input: CreateSecretInput): Promise<Result<Secret>> { return c.post<Secret>(c.orgPath(orgId, "/secrets"), input) }
export async function getSecret(c: Client, orgId: ID, secretId: ID): Promise<Result<Secret>> { return c.get<Secret>(c.orgPath(orgId, `/secrets/${secretId}`)) }
export async function getSecretByName(c: Client, orgId: ID, name: string): Promise<Result<Secret>> { return c.get<Secret>(c.orgPath(orgId, `/secrets/by-name/${encodeURIComponent(name)}`)) }
export async function listSecrets(c: Client, orgId: ID): Promise<Result<Secret[]>> { return c.get<Secret[]>(c.orgPath(orgId, "/secrets")) }
export async function updateSecret(c: Client, orgId: ID, secretId: ID, input: UpdateSecretInput): Promise<Result<Secret>> { return c.put<Secret>(c.orgPath(orgId, `/secrets/${secretId}`), input) }
export async function deleteSecret(c: Client, orgId: ID, secretId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/secrets/${secretId}`)) }
export async function listSecretVersions(c: Client, orgId: ID, secretId: ID): Promise<Result<SecretVersion[]>> { return c.get<SecretVersion[]>(c.orgPath(orgId, `/secrets/${secretId}/versions`)) }
export async function getSecretVersion(c: Client, orgId: ID, secretId: ID, version: number): Promise<Result<Secret>> { return c.get<Secret>(c.orgPath(orgId, `/secrets/${secretId}/versions/${version}`)) }
export async function createServiceCredential(c: Client, orgId: ID, input: CreateServiceCredentialInput): Promise<Result<ServiceCredential>> { return c.post<ServiceCredential>(c.orgPath(orgId, "/service-credentials"), input) }
export async function getServiceCredential(c: Client, orgId: ID, credId: ID): Promise<Result<ServiceCredential>> { return c.get<ServiceCredential>(c.orgPath(orgId, `/service-credentials/${credId}`)) }
export async function listServiceCredentials(c: Client, orgId: ID): Promise<Result<ServiceCredential[]>> { return c.get<ServiceCredential[]>(c.orgPath(orgId, "/service-credentials")) }
export async function rotateServiceCredential(c: Client, orgId: ID, credId: ID): Promise<Result<RotateServiceCredentialResult>> { return c.post<RotateServiceCredentialResult>(c.orgPath(orgId, `/service-credentials/${credId}/rotate`)) }
export async function deleteServiceCredential(c: Client, orgId: ID, credId: ID): Promise<Result<void>> { return c.del(c.orgPath(orgId, `/service-credentials/${credId}`)) }
