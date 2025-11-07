import { redis } from "../index";
import { genOtp } from "shared";

export async function createOtpCache(email: string) {
  const key = `otp:${email}`;
  const otp = genOtp();
  await redis.set(key, otp, "EX", 300);

  return otp;
}

export async function compareOtpCache(
  email: string,
  otp: string
): Promise<boolean> {
  const key = `otp:${email}`;
  const cachedOtp = await redis.get(key);
  return cachedOtp === otp;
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
