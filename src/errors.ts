// ── Structured API errors ──────────────────────────────────────

/**
 * All error codes returned by the Keel Identity API.
 */
export type ErrorCode =
  | "invalid_request"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "validation_error"
  | "rate_limited"
  | "internal_error"
  | "mfa_required"
  | "email_not_verified"
  | "account_locked"
  | "token_expired"
  | "token_invalid"
  | "password_compromised"
  | "sso_required"
  | "device_not_trusted"

/**
 * A structured error from the Keel Identity API.
 *
 * Mirrors the Go APIError type from the server. Use the `code` field
 * for programmatic matching, `message` for user-facing text, and
 * `details` for additional context (e.g., validation errors).
 */
export class ApiError extends Error {
  code: ErrorCode
  statusCode: number
  details: Record<string, unknown>
  rawBody: string

  constructor(
    code: ErrorCode,
    message: string,
    statusCode: number,
    details: Record<string, unknown> = {},
    rawBody: string = "",
  ) {
    super(message)
    this.name = "ApiError"
    this.code = code
    this.statusCode = statusCode
    this.details = details
    this.rawBody = rawBody
  }

  /** Human-readable string: `[not_found] user not found: abc-123` */
  override toString(): string {
    return `[${this.code}] ${this.message}`
  }

  /** Check if this error has a specific error code. */
  is(code: ErrorCode): boolean {
    return this.code === code
  }
}

// ── Sentinel error constructors ─────────────────────────────────

export function notFound(resource: string, id: string): ApiError {
  return new ApiError("not_found", `${resource} not found: ${id}`, 404)
}

export function unauthorized(message = "Authentication required"): ApiError {
  return new ApiError("unauthorized", message, 401)
}

export function forbidden(message = "Insufficient permissions"): ApiError {
  return new ApiError("forbidden", message, 403)
}

export function conflict(message: string): ApiError {
  return new ApiError("conflict", message, 409)
}

export function validationError(
  message: string,
  details: Record<string, unknown> = {},
): ApiError {
  return new ApiError("validation_error", message, 400, details)
}

export function rateLimited(): ApiError {
  return new ApiError("rate_limited", "Too many requests", 429)
}

export function internalError(message: string): ApiError {
  return new ApiError("internal_error", message, 500)
}

// ── Error parsing ──────────────────────────────────────────────

/**
 * Parse an HTTP response body into an ApiError.
 * Falls back to a generic error if the body doesn't match the expected format.
 */
export function parseApiError(
  statusCode: number,
  body: string,
): ApiError {
  try {
    const wrapper = JSON.parse(body) as {
      error?: {
        code?: ErrorCode
        message?: string
        details?: Record<string, unknown>
      }
    }
    if (wrapper?.error?.code) {
      return new ApiError(
        wrapper.error.code,
        wrapper.error.message ?? "Unknown error",
        statusCode,
        wrapper.error.details ?? {},
        body,
      )
    }
  } catch {
    // JSON parse failed — use raw body as message
  }

  return new ApiError("internal_error", body || "Unknown error", statusCode, {}, body)
}
