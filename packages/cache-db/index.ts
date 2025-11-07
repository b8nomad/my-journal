import { Redis } from "ioredis";

const redis = new Redis();

export { redis };

export * from "./src/otp.cache";
export * from "./src/session.cache";