// ── Go-style Result type ───────────────────────────────────────
//
// Every SDK method returns Promise<Result<T>> — a tuple where exactly
// one element is non-null. This mirrors Go's [value, error] pattern:
//
//   const [user, err] = await client.getCurrentUser()
//   if (err) { /* handle error */ }
//   // user is typed as User (non-null) here

import type { ApiError } from "./errors.js"

/**
 * A Go-style result tuple where exactly one element is non-null.
 *
 * - On success: `[data, null]` — `data` is T, `error` is null
 * - On error:   `[null, error]` — `data` is null, `error` is an ApiError
 *
 * TypeScript narrows the type automatically when you check `if (err)`.
 */
export type Result<T> = readonly [data: T, error: null] | readonly [data: null, error: ApiError]

/**
 * Create a success result.
 *
 * @example
 *   return ok({ id: "123", name: "Alice" })
 */
export function ok<T>(data: T): Result<T> {
  return [data, null] as const
}

/**
 * Create an error result.
 *
 * @example
 *   return err(new NotFoundError("user", "abc-123"))
 */
export function err(error: ApiError): Result<never> {
  return [null, error] as const
}

/**
 * Wrap a promise to always return a Result, converting thrown errors
 * into the error side of the tuple.
 *
 * @example
 *   const [user, error] = await attempt(fetchUser(id))
 */
export async function attempt<T>(promise: Promise<T>): Promise<Result<T>> {
  try {
    const data = await promise
    return ok(data)
  } catch (e) {
    if (e instanceof ApiError) {
      return err(e)
    }
    return err(
      new ApiError(
        "internal_error",
        e instanceof Error ? e.message : "An unexpected error occurred",
        500,
      ),
    )
  }
}
