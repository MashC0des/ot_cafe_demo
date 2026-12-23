import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "schmucks_admin_session";

export const ADMIN_ID = process.env.ADMIN_ID || "schmucks-admin";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "schmucks@2026";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || "schmucks-citylight-surat-secret-2026";

function sign(payload: string): string {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
}

export function createSessionToken(adminId: string): string {
  const issuedAt = Date.now().toString();
  const payload = `${adminId}.${issuedAt}`;
  const sig = sign(payload);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [adminId, issuedAt, providedSig] = parts;
  if (!adminId || !issuedAt || !providedSig) return null;

  const payload = `${adminId}.${issuedAt}`;
  const expectedSig = sign(payload);

  const a = Buffer.from(providedSig, "utf-8");
  const b = Buffer.from(expectedSig, "utf-8");
  if (a.length !== b.length) return null;
  if (!crypto.timingSafeEqual(a, b)) return null;

  // Expire sessions after 24 hours
  const ageMs = Date.now() - Number(issuedAt);
  if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs > 1000 * 60 * 60 * 24) {
    return null;
  }

  return adminId;
}

export function validateCredentials(adminId: string, password: string): boolean {
  const idMatch = adminId.trim() === ADMIN_ID;
  const passA = Buffer.from(password, "utf-8");
  const passB = Buffer.from(ADMIN_PASSWORD, "utf-8");
  const passMatch =
    passA.length === passB.length && crypto.timingSafeEqual(passA, passB);
  return idMatch && passMatch;
}

export async function getAuthenticatedAdmin(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
