// ── HTTP client ────────────────────────────────────────────────
//
// Handles authentication, request lifecycle, error parsing, and retries.
// All API methods return Go-style Promise<Result<T>> tuples.

import type { ID, ListOptions } from "./types.js"
import { parseApiError, ApiError, unauthorized } from "./errors.js"
import { type Result, ok, err } from "./result.js"

/** Authentication methods supported by the client. */
export type AuthMethod =
  | { type: "apiKey"; key: string }
  | { type: "accessToken"; token: string }
  | { type: "sessionToken"; token: string }

export interface ClientOptions {
  baseURL: string
  auth?: AuthMethod
  adminApiKey?: string
  userAgent?: string
  timeout?: number // ms
  retryMax?: number
}

export class Client {
  readonly baseURL: string
  private auth: AuthMethod | undefined
  private adminApiKey: string | undefined
  private userAgent: string
  private timeout: number
  private retryMax: number
  private defaultOrgId: ID = ""

  constructor(opts: ClientOptions) {
    this.baseURL = opts.baseURL.replace(/\/$/, "")
    this.auth = opts.auth
    this.adminApiKey = opts.adminApiKey
    this.userAgent = opts.userAgent ?? "keel-identity-js/1.0"
    this.timeout = opts.timeout ?? 30_000
    this.retryMax = opts.retryMax ?? 1
  }

  /** Set the default organization ID for scoped API calls. */
  setOrgId(orgId: ID): void {
    this.defaultOrgId = orgId
  }

  /** Get the default organization ID. */
  getOrgId(): ID {
    return this.defaultOrgId
  }

  /** Update authentication at runtime. */
  setAuth(auth: AuthMethod): void {
    this.auth = auth
  }

  // ── HTTP verbs returning Result<T> ──────────────────────────

  async get<T>(path: string): Promise<Result<T>> {
    return this.request<T>("GET", path)
  }

  async post<T>(path: string, body?: unknown): Promise<Result<T>> {
    return this.request<T>("POST", path, body)
  }

  async put<T>(path: string, body?: unknown): Promise<Result<T>> {
    return this.request<T>("PUT", path, body)
  }

  async patch<T>(path: string, body?: unknown): Promise<Result<T>> {
    return this.request<T>("PATCH", path, body)
  }

  async del<T = void>(path: string): Promise<Result<T>> {
    return this.request<T>("DELETE", path)
  }

  // ── Core request engine ─────────────────────────────────────

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Result<T>> {
    const url = `${this.baseURL}${path}`
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": this.userAgent,
    }

    // Admin API key
    if (this.adminApiKey && path.startsWith("/api/v1/admin")) {
      headers["X-Admin-API-Key"] = this.adminApiKey
    }

    // Authentication
    if (this.auth) {
      switch (this.auth.type) {
        case "apiKey":
          headers["Authorization"] = this.auth.key
          break
        case "accessToken":
          headers["Authorization"] = `Bearer ${this.auth.token}`
          break
        case "sessionToken":
          headers["Cookie"] = `__Host-keel-session=${this.auth.token}`
          break
      }
    }

    let lastErr: ApiError | undefined

    for (let attempt = 0; attempt <= this.retryMax; attempt++) {
      try {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), this.timeout)

        const init: RequestInit = { method, headers, signal: controller.signal }
        if (body !== undefined && method !== "GET" && method !== "DELETE") {
          init.body = JSON.stringify(body)
        }

        const resp = await fetch(url, init)
        clearTimeout(timer)

        const respBody = await resp.text()

        if (resp.ok) {
          if (!respBody) return ok(undefined as T)
          try {
            return ok(JSON.parse(respBody) as T)
          } catch {
            return ok(respBody as unknown as T)
          }
        }

        const apiErr = parseApiError(resp.status, respBody)

        // 401 — don't retry client auth errors
        if (resp.status === 401) {
          return err(apiErr)
        }

        // 429 — retry with backoff
        if (resp.status === 429 && attempt < this.retryMax) {
          const retryAfter = resp.headers.get("Retry-After")
          if (retryAfter) {
            await new Promise((r) => setTimeout(r, Number(retryAfter) * 1000))
          }
          lastErr = apiErr
          continue
        }

        // 4xx — don't retry (except 429 handled above)
        if (resp.status >= 400 && resp.status < 500) {
          return err(apiErr)
        }

        // 5xx — retry
        lastErr = apiErr
        if (attempt < this.retryMax) {
          await new Promise((r) => setTimeout(r, 500 * (attempt + 1)))
        }
      } catch (e) {
        if (e instanceof ApiError) {
          lastErr = e
        } else if (e instanceof DOMException && e.name === "AbortError") {
          lastErr = new ApiError("internal_error", "Request timed out", 0)
        } else {
          lastErr = new ApiError(
            "internal_error",
            e instanceof Error ? e.message : "Network error",
            0,
          )
        }
        if (attempt < this.retryMax) {
          await new Promise((r) => setTimeout(r, 500 * (attempt + 1)))
        }
      }
    }

    return err(lastErr ?? new ApiError("internal_error", "Request failed", 0))
  }

  // ── Path helpers ────────────────────────────────────────────

  /** Build an org-scoped path: /api/v1/orgs/{orgId}/... */
  orgPath(orgId: ID, suffix: string): string {
    const id = orgId || this.defaultOrgId
    return `/api/v1/orgs/${id}${suffix}`
  }

  /** Build query string for list endpoints. */
  static listQuery(opts: ListOptions = {}): string {
    const page = opts.page ?? 1
    const perPage = Math.min(opts.perPage ?? 50, 200)
    return `?page=${page}&per_page=${perPage}`
  }
}
