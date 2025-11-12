import { redis } from "../index";

export async function createSessionCache(
  id: string,
  name: string,
  email: string
): Promise<string> {
  const sessionId = crypto.randomUUID();
  const key = `session:${sessionId}`;

  const value = JSON.stringify({ id, name, email });
  const ttlSeconds = 24 * 60 * 60; // 1 day expiration
  await redis.set(key, value, "EX", ttlSeconds);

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

  await redis.del(key);
  return;
}