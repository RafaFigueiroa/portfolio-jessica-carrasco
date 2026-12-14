import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "jc_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 8;

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set to a random value of at least 32 characters.");
  }
  return secret;
}

export function credentialsConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 32);
}

export function checkAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedUsername || !expectedPassword || !process.env.ADMIN_SESSION_SECRET) return false;

  const usernameMatches = timingSafeEqual(
    createHmac("sha256", "username-check").update(username).digest(),
    createHmac("sha256", "username-check").update(expectedUsername).digest(),
  );
  const passwordMatches = timingSafeEqual(
    createHmac("sha256", "password-check").update(password).digest(),
    createHmac("sha256", "password-check").update(expectedPassword).digest(),
  );
  return usernameMatches && passwordMatches;
}

export function createAdminSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS;
  const payload = Buffer.from(JSON.stringify({ exp: expiresAt })).toString("base64url");
  const signature = createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  return { value: `${payload}.${signature}`, maxAge: SESSION_DURATION_SECONDS };
}

export function isValidAdminSession(value?: string) {
  if (!value || !process.env.ADMIN_SESSION_SECRET) return false;
  const [payload, signature, extra] = value.split(".");
  if (!payload || !signature || extra) return false;

  const expected = createHmac("sha256", process.env.ADMIN_SESSION_SECRET).update(payload).digest();
  let actual: Buffer;
  try {
    actual = Buffer.from(signature, "base64url");
  } catch {
    return false;
  }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: unknown };
    return typeof decoded.exp === "number" && decoded.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}
