import { redis } from "../index";

export async function createSessionCache(
  id: string,
  email: string
): Promise<string> {
  const emailIndexKey = `email:sessions:${email}`;
  const now = Date.now();
  await redis.zremrangebyscore(emailIndexKey, 0, now);
  const activeSessions = await redis.zcard(emailIndexKey);
  const MAX_SESSIONS = 3;
  if (activeSessions >= MAX_SESSIONS) {
    throw new Error(
      "Maximum active sessions reached. Please log out from other devices."
    );
  }

  const sessionId = crypto.randomUUID();
  const key = `session:${sessionId}`;

  const value = JSON.stringify({ id, email });
  const ttlSeconds = 24 * 60 * 60; // 1 day expiration
  await redis.set(key, value, "EX", ttlSeconds);

  const emailIndexKey2 = `email:sessions:${email}`;
  const expiresAt = Date.now() + ttlSeconds * 1000;
  await redis.zadd(emailIndexKey2, expiresAt, sessionId);

  return sessionId;
}

export async function getSessionCache(
  sessionId: string
): Promise<{ id: string; email: string } | null> {
  const key = `session:${sessionId}`;
  const sessionData = await redis.get(key);

  if (!sessionData) {
    return null;
  }

  return JSON.parse(sessionData);
}

export async function deleteSessionCache(sessionId: string): Promise<void> {
  const key = `session:${sessionId}`;
  // Try to fetch the session to remove it from the email index as well
  const raw = await redis.get(key);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as { id: string; email: string };
      const emailIndexKey = `email:sessions:${parsed.email}`;
      await redis.zrem(emailIndexKey, sessionId);
    } catch (_) {
      // ignore JSON parse errors; proceed with deletion
    }
  }

  await redis.del(key);
  return;
}

/**
 * Count active sessions for the given email.
 * An "active" session is one whose session key has not yet expired. We keep
 * a sorted-set index per email with the expiration timestamp as the score.
 * Before counting, we prune expired entries from the index.
 */
export async function countSessionsByEmail(email: string): Promise<number> {
  const emailIndexKey = `email:sessions:${email}`;
  const now = Date.now();
  // Remove expired entries (scores <= now)
  await redis.zremrangebyscore(emailIndexKey, 0, now);
  // Return the number of active sessions
  return await redis.zcard(emailIndexKey);
}
