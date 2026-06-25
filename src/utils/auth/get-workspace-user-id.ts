import { getDevUserId } from "@/config/dev-user";

/**
 * Workspace user id for API payloads when auth is not wired.
 */
export const getWorkspaceUserId = (): string => getDevUserId();
