import { redis } from "../index";
import { genOtp, sha256Hash, compareSha256Hash } from "shared";

export async function createOtpCache(email: string) {
  const key = `otp:${email}`;
  const otp = genOtp();

  const encrypted = sha256Hash(otp);
  
  await redis.set(key, encrypted, "EX", 300);

  return otp;
}

export async function compareOtpCache(
  email: string,
  otp: string
): Promise<boolean> {
  const key = `otp:${email}`;
  const cachedOtp = await redis.get(key);
  return compareSha256Hash(otp, cachedOtp!);
}

export async function checkOtpCache(email: string): Promise<boolean> {
  const key = `otp:${email}`;
  const cachedOtp = await redis.get(key);
  return cachedOtp !== null;
}

export async function deleteOtpCache(email: string) {
  const key = `otp:${email}`;
  await redis.del(key);

  return;
}
