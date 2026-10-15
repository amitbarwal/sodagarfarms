import crypto from "crypto";

const DEFAULT_USERNAME = process.env.ADMIN_USERNAME || "admin";
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "Sodagar@Honey2026!";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  "sodagar_farms_high_security_master_secret_key_2026_honey_apiary";

export const COOKIE_NAME = "sf_admin_session";
export const SESSION_MAX_AGE_SECONDS = 12 * 60 * 60; // 12 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes lockout

// In-memory rate limiting and brute-force attempt tracker
// Tracks attempts per client IP or identifier
const attemptTracker = new Map();

/**
 * Constant-time string comparison to prevent timing attacks
 */
export function timingSafeCompare(a, b) {
  if (typeof a !== "string" || typeof b !== "string") {
    return false;
  }
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) {
    // Pad to same length to prevent timing leakage on length mismatch
    const dummy = Buffer.alloc(aBuf.length);
    crypto.timingSafeEqual(aBuf, dummy);
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

/**
 * Check if the client IP is currently locked out
 */
export function checkRateLimit(clientIp = "default") {
  const now = Date.now();
  const record = attemptTracker.get(clientIp);

  if (!record) {
    return {
      isLocked: false,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
      lockoutSecondsLeft: 0,
    };
  }

  // Check if existing lockout has expired
  if (record.lockedUntil && record.lockedUntil > now) {
    const lockoutSecondsLeft = Math.ceil((record.lockedUntil - now) / 1000);
    return {
      isLocked: true,
      remainingAttempts: 0,
      lockoutSecondsLeft,
    };
  }

  // If lockout expired, reset
  if (record.lockedUntil && record.lockedUntil <= now) {
    attemptTracker.delete(clientIp);
    return {
      isLocked: false,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
      lockoutSecondsLeft: 0,
    };
  }

  const remaining = Math.max(0, MAX_FAILED_ATTEMPTS - record.attempts);
  return {
    isLocked: false,
    remainingAttempts: remaining,
    lockoutSecondsLeft: 0,
  };
}

/**
 * Record a failed login attempt for the client IP
 */
export function recordFailedAttempt(clientIp = "default") {
  const now = Date.now();
  const record = attemptTracker.get(clientIp) || { attempts: 0, firstAttemptAt: now };

  record.attempts += 1;
  record.lastAttemptAt = now;

  if (record.attempts >= MAX_FAILED_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_DURATION_MS;
    attemptTracker.set(clientIp, record);
    return {
      isLocked: true,
      remainingAttempts: 0,
      lockoutSecondsLeft: Math.ceil(LOCKOUT_DURATION_MS / 1000),
    };
  }

  attemptTracker.set(clientIp, record);
  return {
    isLocked: false,
    remainingAttempts: MAX_FAILED_ATTEMPTS - record.attempts,
    lockoutSecondsLeft: 0,
  };
}

/**
 * Reset failed attempts upon successful authentication
 */
export function resetFailedAttempts(clientIp = "default") {
  attemptTracker.delete(clientIp);
}

/**
 * Verify username & password against system credentials
 */
export function verifyCredentials(inputUser, inputPass) {
  const expectedUser = process.env.ADMIN_USERNAME || DEFAULT_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;

  const userMatch = timingSafeCompare(inputUser, expectedUser);
  const passMatch = timingSafeCompare(inputPass, expectedPass);

  return userMatch && passMatch;
}

/**
 * Create a cryptographically signed session token (HMAC-SHA256)
 */
export function createSessionToken(username, role = "admin") {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    username,
    role,
    iat: now,
    exp: now + SESSION_MAX_AGE_SECONDS,
    jti: crypto.randomBytes(16).toString("hex"),
  };

  const payloadString = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payloadString)
    .digest("base64url");

  return `${payloadString}.${signature}`;
}

/**
 * Verify and decode an HMAC-SHA256 session token
 */
export function verifySessionToken(token) {
  if (!token || typeof token !== "string") {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }

  const [payloadString, signature] = parts;
  const expectedSignature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payloadString)
    .digest("base64url");

  if (!timingSafeCompare(signature, expectedSignature)) {
    return null;
  }

  try {
    const payloadJson = Buffer.from(payloadString, "base64url").toString("utf8");
    const payload = JSON.parse(payloadJson);

    const now = Math.floor(Date.now() / 1000);
    if (!payload.exp || payload.exp < now) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
