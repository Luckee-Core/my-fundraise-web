/**
 * Dev workspace user id for API calls when auth is not wired.
 */
export const getDevUserId = (): string =>
  (typeof process !== "undefined" ? process.env.NEXT_PUBLIC_DEV_USER_ID : undefined)?.trim() ?? "";
