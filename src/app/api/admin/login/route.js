import { NextResponse } from "next/server";
import {
  checkRateLimit,
  recordFailedAttempt,
  resetFailedAttempts,
  verifyCredentials,
  createSessionToken,
  COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/adminSecurity";

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}

export async function POST(request) {
  try {
    const clientIp = getClientIp(request);
    const rateLimitStatus = checkRateLimit(clientIp);

    // 1. Check if client IP is currently locked out
    if (rateLimitStatus.isLocked) {
      return NextResponse.json(
        {
          success: false,
          error: "Account temporarily locked due to excessive failed attempts.",
          isLocked: true,
          lockoutSecondsLeft: rateLimitStatus.lockoutSecondsLeft,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: "Please enter both Admin ID and Password." },
        { status: 400 }
      );
    }

    // 2. Validate credentials with timing-safe comparison
    const isValid = verifyCredentials(username.trim(), password);

    if (!isValid) {
      const attemptResult = recordFailedAttempt(clientIp);

      if (attemptResult.isLocked) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Maximum failed attempts reached. System locked for 15 minutes to prevent unauthorized access.",
            isLocked: true,
            lockoutSecondsLeft: attemptResult.lockoutSecondsLeft,
            remainingAttempts: 0,
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: "Invalid Admin ID or Password.",
          isLocked: false,
          remainingAttempts: attemptResult.remainingAttempts,
        },
        { status: 401 }
      );
    }

    // 3. Credentials are valid — reset attempt counters and create signed session token
    resetFailedAttempts(clientIp);
    const token = createSessionToken(username.trim(), "admin");

    const response = NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: {
        username: username.trim(),
        role: "admin",
      },
    });

    // 4. Set secure HTTP-only cookie
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { success: false, error: "Authentication system error. Please try again." },
      { status: 500 }
    );
  }
}
