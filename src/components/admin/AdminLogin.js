"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Lock,
  User,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Sparkles,
  KeyRound,
  Clock,
  Info,
} from "lucide-react";

export default function AdminLogin({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [remainingAttempts, setRemainingAttempts] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutSeconds, setLockoutSeconds] = useState(0);

  // Security Verification Challenge (Bot Defense)
  const [num1, setNum1] = useState(7);
  const [num2, setNum2] = useState(4);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaError, setCaptchaError] = useState(false);

  const regenerateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 8) + 2;
    setNum1(n1);
    setNum2(n2);
    setCaptchaAnswer("");
  };

  useEffect(() => {
    regenerateCaptcha();
  }, []);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutSeconds <= 0) {
      if (isLocked) {
        setIsLocked(false);
        setErrorMsg("");
      }
      return;
    }

    const timer = setInterval(() => {
      setLockoutSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [lockoutSeconds, isLocked]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setCaptchaError(false);

    if (isLocked) return;

    // Verify Human Security Challenge
    if (parseInt(captchaAnswer, 10) !== num1 + num2) {
      setCaptchaError(true);
      setErrorMsg("Security challenge answer is incorrect. Please verify you are human.");
      regenerateCaptcha();
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        onLoginSuccess(data.user);
      } else {
        setErrorMsg(data.error || "Authentication failed.");
        if (data.isLocked) {
          setIsLocked(true);
          setLockoutSeconds(data.lockoutSecondsLeft || 900);
        } else if (data.remainingAttempts !== undefined) {
          setRemainingAttempts(data.remainingAttempts);
        }
        regenerateCaptcha();
      }
    } catch (err) {
      console.error("Login request error:", err);
      setErrorMsg("Unable to connect to authentication server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatLockoutTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#063A23] font-sans flex flex-col justify-between relative overflow-hidden selection:bg-[#C69214]/20 selection:text-[#063A23]">
      {/* Background Ambience Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C69214]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#063A23]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <header className="p-6 flex items-center justify-between max-w-6xl mx-auto w-full z-10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 rounded-2xl bg-white p-1.5 flex items-center justify-center border border-[#C69214]/40 shadow-xs group-hover:border-[#C69214] transition-colors">
            <Image
              src="/images/logo-transparent.png"
              alt="Sodagar Farms Logo"
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>
          <div>
            <span className="font-serif font-bold text-base text-[#063A23] block leading-tight">
              Sodagar Farms
            </span>
            <span className="text-[10px] text-[#4E6558] font-medium">Artisanal Nomad Apiaries</span>
          </div>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E6558] hover:text-[#063A23] bg-white border border-[#063A23]/10 px-3.5 py-1.5 rounded-xl shadow-2xs hover:border-[#C69214] transition-all"
        >
          <span>Storefront</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">
        <div className="w-full max-w-md bg-white border border-[#063A23]/15 rounded-3xl p-7 sm:p-9 shadow-xl shadow-[#063A23]/5 space-y-6">
          {/* Card Top Brand Info */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#063A23] text-[#F5D77F] flex items-center justify-center mx-auto shadow-md">
              <ShieldCheck className="w-7 h-7 text-[#E5B842]" />
            </div>

            <h2 className="text-2xl font-serif font-bold text-[#063A23] tracking-tight">
              Admin Portal Gateway
            </h2>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#146338]/10 text-[#146338] text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>256-Bit Encrypted High Security</span>
            </div>
          </div>

          {/* Error / Alert Display */}
          {errorMsg && (
            <div
              className={`p-3.5 rounded-2xl text-xs flex items-start gap-2.5 border animate-in fade-in duration-200 ${
                isLocked
                  ? "bg-red-50 text-red-800 border-red-300"
                  : "bg-[#FAF3DE] text-[#8B6407] border-[#C69214]/40"
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-semibold block">{errorMsg}</span>
                {isLocked && lockoutSeconds > 0 && (
                  <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-red-700">
                    <Clock className="w-3 h-3" />
                    <span>Security Lockout Ends In: {formatLockoutTime(lockoutSeconds)}</span>
                  </div>
                )}
                {!isLocked && remainingAttempts !== null && remainingAttempts < 5 && (
                  <span className="text-[11px] block font-medium">
                    Warning: Only {remainingAttempts} {remainingAttempts === 1 ? "attempt" : "attempts"} remaining before security lockout.
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Admin ID / Username */}
            <div className="space-y-1.5">
              <label className="block text-[#063A23] font-bold">Admin ID / Username</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#4E6558] absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  disabled={isLocked || loading}
                  placeholder="Enter administrator ID"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-2xl pl-10 pr-3.5 py-2.5 text-xs text-[#063A23] outline-none transition-colors disabled:opacity-50"
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[#063A23] font-bold">Security Password</label>
                <span className="text-[10px] text-[#4E6558]">Case sensitive</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#4E6558] absolute left-3.5 top-3" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  disabled={isLocked || loading}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#063A23]/15 focus:border-[#C69214] rounded-2xl pl-10 pr-10 py-2.5 text-xs text-[#063A23] outline-none transition-colors disabled:opacity-50 font-mono"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 p-0.5 text-[#4E6558] hover:text-[#063A23]"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Anti-Bot Security Challenge */}
            <div className="p-3 bg-[#FAF8F5] rounded-2xl border border-[#063A23]/10 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#063A23] flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#C69214]" />
                  <span>Human Verification:</span>
                </span>
                <span className="font-bold text-[#063A23] font-mono bg-white px-2.5 py-0.5 rounded-lg border border-[#063A23]/10 shadow-2xs">
                  {num1} + {num2} = ?
                </span>
              </div>
              <input
                type="number"
                required
                disabled={isLocked || loading}
                placeholder="Enter the sum above"
                value={captchaAnswer}
                onChange={(e) => setCaptchaAnswer(e.target.value)}
                className={`w-full bg-white border rounded-xl px-3 py-1.5 text-xs text-[#063A23] outline-none ${
                  captchaError ? "border-red-400" : "border-[#063A23]/15 focus:border-[#C69214]"
                }`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLocked || loading}
              className={`w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                isLocked
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "btn-gold active:scale-98"
              }`}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isLocked ? (
                <span>System Locked ({formatLockoutTime(lockoutSeconds)})</span>
              ) : (
                <>
                  <span>Authenticate &bull; Enter Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Credentials Notice Pill */}
          <div className="pt-2 border-t border-[#063A23]/10">
            <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#063A23]/10 text-[11px] text-[#4E6558] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#063A23]">
                <Info className="w-3.5 h-3.5 text-[#C69214]" />
                <span>Configured Credentials</span>
              </div>
              <p className="font-mono text-[10px] text-[#063A23]">
                ID: <span className="font-bold">admin</span> &bull; Pass: <span className="font-bold">Sodagar@Honey2026!</span>
              </p>
              <p className="text-[10px] text-[#4E6558]/80">
                You can change these anytime in <code className="bg-white px-1 py-0.5 rounded border border-[#063A23]/10">.env.local</code>.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-xs text-[#4E6558] z-10">
        <p>&copy; {new Date().getFullYear()} Sodagar Farms. Pure, Natural &amp; Organic Artisanal Bee Honey.</p>
      </footer>
    </div>
  );
}
