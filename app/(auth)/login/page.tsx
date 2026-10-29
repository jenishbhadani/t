"use client";

import { useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { AuthHeroPanel } from "@/components/auth/AuthHeroPanel";
import { GoogleButton } from "@/components/auth/GoogleButton";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect") || searchParams.get("callbackUrl") || "/";
  const urlError = searchParams.get("error");
  const isInvite = redirectParam.includes("/invite/");

  // Mode: "password" (default) or "magic-link"
  const [authMode, setAuthMode] = useState<"password" | "magic-link">("password");

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMagicLinkSent, setIsMagicLinkSent] = useState(false);

  // Error handling
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [errorMessage, setErrorMessage] = useState(
    urlError === "INVALID_TOKEN"
      ? "The magic sign-in link is invalid or has expired. Please try signing in again."
      : urlError === "access_denied"
      ? "Google sign-in was canceled or access was denied."
      : urlError
      ? `Authentication error: ${urlError}`
      : ""
  );

  const signUpLink = `/sign-up${
    redirectParam && redirectParam !== "/"
      ? `?redirect=${encodeURIComponent(redirectParam)}`
      : ""
  }`;

  function validate() {
    const errs: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      errs.email = "Email address is required";
    } else if (!emailRegex.test(email.trim())) {
      errs.email = "Please enter a valid email address";
    }

    if (authMode === "password" && !password) {
      errs.password = "Password is required";
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // Handle password sign-in
  async function handlePasswordSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (isLoading) return;
    if (!validate()) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      const callbackURL = redirectParam.startsWith("http")
        ? redirectParam
        : `${window.location.origin}${redirectParam.startsWith("/") ? redirectParam : `/${redirectParam}`}`;

      const { data, error } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        callbackURL,
      });

      if (error) {
        if (
          error.message?.toLowerCase().includes("invalid email or password") ||
          error.code === "INVALID_EMAIL_OR_PASSWORD"
        ) {
          setErrorMessage("Invalid email or password. Please try again.");
        } else {
          setErrorMessage(error.message || "Sign in failed. Please check your credentials.");
        }
        setIsLoading(false);
      } else {
        if (data && typeof window !== "undefined") {
          window.location.href = callbackURL;
        } else {
          router.push(redirectParam);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Network error. Please try again.";
      setErrorMessage(msg);
      setIsLoading(false);
    }
  }

  // Handle magic link sign-in (legacy/alternative option)
  async function handleMagicLinkSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (isLoading) return;
    if (!validate()) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      const callbackURL = redirectParam.startsWith("http")
        ? redirectParam
        : `${window.location.origin}${redirectParam.startsWith("/") ? redirectParam : `/${redirectParam}`}`;

      const { error } = await authClient.signIn.magicLink({
        email: email.trim().toLowerCase(),
        callbackURL,
      });

      if (error) {
        setErrorMessage(error.message || "Failed to send magic link. Please try again.");
      } else {
        setIsMagicLinkSent(true);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to send magic link.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="h-screen max-h-screen overflow-hidden flex w-full">
      {/* ── Left Panel ── */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-center w-full max-w-[480px] lg:max-w-[490px] h-full max-h-screen px-7 sm:px-10 lg:px-12 py-4 bg-white border-r border-gray-100 overflow-y-auto"
      >
        {/* Logo */}
        <div className="mb-3">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <Image
              src="/logo-green.png"
              alt="TeamOrbit Logo"
              width={26}
              height={20}
              className="h-5.5 w-auto object-contain shrink-0"
              priority
            />
            <span className="text-lg font-bold text-gray-900 tracking-tight">TeamOrbit</span>
          </Link>
        </div>

        <AnimatePresence mode="wait">
          {!isMagicLinkSent ? (
            <motion.div
              key="signin-form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-0.5 tracking-tight">
                {isInvite ? "Join Workspace" : "Sign in to TeamOrbit"}
              </h1>
              <p className="text-gray-500 text-xs mb-3.5 leading-relaxed">
                {isInvite
                  ? "Sign in to accept your team invitation and open your workspace."
                  : "Welcome back! Enter your details to continue."}
              </p>

              {isInvite && (
                <div className="mb-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                  <Sparkles size={14} className="text-emerald-600 shrink-0" />
                  <span>You will be redirected straight to the workspace after signing in.</span>
                </div>
              )}

              {/* Error Alert */}
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-3 flex items-start gap-2 text-red-600 text-xs bg-red-50 border border-red-100 rounded-lg p-2.5"
                >
                  <AlertCircle size={14} className="shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}

              {/* Continue with Google */}
              <div className="mb-3">
                <GoogleButton
                  redirectParam={redirectParam}
                  disabled={isLoading}
                  onError={(err) => setErrorMessage(err)}
                />
              </div>

              {/* Divider: Clean single line with shrink-0 and whitespace-nowrap */}
              <div className="relative flex items-center justify-center my-3 w-full">
                <div className="flex-1 border-t border-gray-200" />
                <span className="shrink-0 px-3 text-[10.5px] uppercase tracking-wider text-gray-400 font-medium whitespace-nowrap bg-white select-none">
                  {authMode === "password" ? "Or sign in with email" : "Or use magic link"}
                </span>
                <div className="flex-1 border-t border-gray-200" />
              </div>

              {/* Primary Email & Password Form */}
              {authMode === "password" ? (
                <form onSubmit={handlePasswordSignIn} className="space-y-2.5" noValidate>
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="signin-email"
                      className="block text-[10.5px] font-semibold text-gray-700 uppercase tracking-wider mb-0.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                      <input
                        id="signin-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email)
                            setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        disabled={isLoading}
                        className={`w-full pl-9 pr-3 py-2 rounded-lg border ${
                          fieldErrors.email
                            ? "border-red-300 focus:border-red-500 focus:ring-red-500/15"
                            : "border-gray-300 focus:border-emerald-600 focus:ring-emerald-500/15"
                        } bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-[13px] outline-none focus:ring-3 transition-all shadow-xs`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle size={11} />
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="signin-password"
                      className="block text-[10.5px] font-semibold text-gray-700 uppercase tracking-wider mb-0.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                      <input
                        id="signin-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (fieldErrors.password)
                            setFieldErrors((prev) => ({ ...prev, password: undefined }));
                        }}
                        placeholder="Enter your password"
                        disabled={isLoading}
                        className={`w-full pl-9 pr-9 py-2 rounded-lg border ${
                          fieldErrors.password
                            ? "border-red-300 focus:border-red-500 focus:ring-red-500/15"
                            : "border-gray-300 focus:border-emerald-600 focus:ring-emerald-500/15"
                        } bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-[13px] outline-none focus:ring-3 transition-all shadow-xs`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        tabIndex={-1}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-0.5"
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle size={11} />
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    id="signin-submit-btn"
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm transition-all shadow-xs active:scale-[0.99] cursor-pointer mt-1"
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                        <span>Signing in…</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Magic Link Alternative Form */
                <form onSubmit={handleMagicLinkSignIn} className="space-y-3" noValidate>
                  <div>
                    <label
                      htmlFor="magiclink-email"
                      className="block text-[10.5px] font-semibold text-gray-700 uppercase tracking-wider mb-0.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                      <input
                        id="magiclink-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email)
                            setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        disabled={isLoading}
                        className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 focus:border-emerald-600 focus:ring-3 focus:ring-emerald-500/15 bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-[13px] outline-none transition-all shadow-xs"
                      />
                    </div>
                  </div>

                  <button
                    id="magiclink-submit-btn"
                    type="submit"
                    disabled={isLoading || !email}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm transition-all shadow-xs active:scale-[0.99] cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                        <span>Sending Link…</span>
                      </>
                    ) : (
                      <>
                        <Mail size={14} />
                        <span>Send Magic Link</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Mode switcher (Password vs Magic Link) */}
              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode(authMode === "password" ? "magic-link" : "password");
                    setErrorMessage("");
                    setFieldErrors({});
                  }}
                  className="text-xs text-gray-500 hover:text-gray-800 underline underline-offset-2 transition-colors cursor-pointer"
                >
                  {authMode === "password"
                    ? "Prefer passwordless? Sign in with Magic Link"
                    : "Have a password? Sign in with Email & Password"}
                </button>
              </div>

              {/* Don't have an account? Sign up */}
              <p className="text-center text-xs text-gray-500 mt-4">
                Don&apos;t have an account?{" "}
                <Link
                  href={signUpLink}
                  className="font-semibold text-emerald-600 hover:text-emerald-700 underline underline-offset-2 transition-colors"
                >
                  Sign up
                </Link>
              </p>

              <p className="text-center text-[10px] text-gray-400 mt-2 leading-tight">
                By signing in, you agree to TeamOrbit&apos;s{" "}
                <Link href="/terms" className="underline hover:text-gray-600">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline hover:text-gray-600">
                  Privacy Policy
                </Link>
                .
              </p>
            </motion.div>
          ) : (
            /* Magic Link Sent confirmation */
            <motion.div
              key="magiclink-sent"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="text-center py-6"
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-emerald-50 text-emerald-600 border border-emerald-100">
                <CheckCircle2 size={28} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Check your email</h2>
              <p className="text-gray-500 text-xs leading-relaxed mb-1">
                We sent a magic sign-in link to
              </p>
              <p className="font-semibold text-gray-900 text-xs mb-4">{email}</p>
              <p className="text-gray-400 text-[11px] leading-relaxed">
                Click the link in your email to sign in. The link will expire in 10 minutes.
              </p>
              <button
                onClick={() => {
                  setIsMagicLinkSent(false);
                  setEmail("");
                }}
                className="mt-6 text-xs text-gray-500 hover:text-gray-800 underline underline-offset-2 transition-colors cursor-pointer"
              >
                Use a different email or password
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Right Hero Panel ── */}
      <AuthHeroPanel />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-white">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
