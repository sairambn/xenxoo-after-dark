// This file previously contained Lovable-specific error reporting.
// It is intentionally left as a no-op so any remaining imports do not break the build.
// Safe to delete this file once confirmed nothing imports it.

export function reportLovableError(
  _error: unknown,
  _context: Record<string, unknown> = {},
) {
  // no-op — Lovable integration removed
}
