import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

export const hashPassword = (password: string) => {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

export const verifyPassword = (plain: string, stored: string): boolean => {
  const [salt, storedHash] = stored.split(":");
  if (!salt || !storedHash) return false;
  const plainHash = scryptSync(plain, salt, 64);
  const storedHashBuf = Buffer.from(storedHash, "hex");
  return timingSafeEqual(plainHash, storedHashBuf);
};
