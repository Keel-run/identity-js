import type { Client } from "./client.js"
import type { Result } from "./result.js"
import type { ID, Device } from "./types.js"

export async function listDevices(c: Client): Promise<Result<Device[]>> { return c.get<Device[]>("/api/v1/auth/devices") }
export async function renameDevice(c: Client, deviceId: ID, name: string): Promise<Result<void>> { return c.patch(`/api/v1/auth/devices/${deviceId}`, { name }) }
export async function trustDevice(c: Client, deviceId: ID, trusted: boolean): Promise<Result<void>> { return c.post(`/api/v1/auth/devices/${deviceId}/trust`, { trusted }) }
export async function revokeDevice(c: Client, deviceId: ID): Promise<Result<void>> { return c.del(`/api/v1/auth/devices/${deviceId}`) }
