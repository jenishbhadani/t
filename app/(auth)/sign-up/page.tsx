"use client";

import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { AuthHeroPanel } from "@/components/auth/AuthHeroPanel";
import { GoogleButton } from "@/components/auth/GoogleButton";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect") || searchParams.get("callbackUrl") || "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs: typeof errors = {};

    if (!name.trim()) {
      errs.name = "Full name is required";
    } else if (name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      errs.email = "Email address is required";
    } else if (!emailRegex.test(email.trim())) {
      errs.email = "Please enter a valid email address";
    }

    if (!password) {
      errs.password = "Password is required";
    } else if (password.length < 8) {
      errs.password = "Password must be at least 8 characters";
    }

    if (!confirmPassword) {
      errs.confirmPassword = "Confirm password is required";
    } else if (password !== confirmPassword) {
      errs.confirmPassword = "Passwords do not match";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isLoading) return;

    if (!validate()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const callbackURL = redirectParam.startsWith("http")
        ? redirectParam
        : `${window.location.origin}${redirectParam.startsWith("/") ? redirectParam : `/${redirectParam}`}`;

      const { data, error } = await authClient.signUp.email({
        email: email.trim().toLowerCase(),
        password,
        name: name.trim(),
        callbackURL,
      });

      if (error) {
        setErrors({
          general:
            error.message ||
            "Unable to create account. Please check your information and try again.",
        });
        setIsLoading(false);
      } else {
        setIsSuccess(true);
        setTimeout(() => {
          if (data && typeof window !== "undefined") {
            window.location.href = callbackURL;
          } else {
            router.push(redirectParam);
          }
        }, 800);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please check your network.";
      setErrors({ general: message });
      setIsLoading(false);
    }
  }

  const loginLink = `/login${
    redirectParam && redirectParam !== "/"
      ? `?redirect=${encodeURIComponent(redirectParam)}`
      : ""
  }`;

  return (
    <div className="h-screen max-h-screen overflow-hidden flex w-full">
      {/* ── Left Panel ── */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-center w-full max-w-[480px] lg:max-w-[490px] h-full max-h-screen px-7 sm:px-10 lg:px-12 py-3 bg-white border-r border-gray-100 overflow-y-auto"
      >
        {/* Logo */}
        <div className="mb-2">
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

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 bg-emerald-50 text-emerald-600 border border-emerald-100">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Account Created!</h2>
            <p className="text-gray-500 text-xs leading-relaxed mb-4">
              Welcome aboard, <strong>{name}</strong>! Redirecting you to your workspace…
            </p>
            <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
          </motion.div>
        ) : (
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-0.5 tracking-tight">
              Create your account
            </h1>
            <p className="text-gray-500 text-xs mb-3 leading-relaxed">
              Start collaborating with your team on TeamOrbit today.
            </p>

            {/* General error message */}
            {errors.general && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-2.5 flex items-start gap-2 text-red-600 text-xs bg-red-50 border border-red-100 rounded-lg p-2"
              >
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>{errors.general}</span>
              </motion.div>
            )}

            {/* Google OAuth Button */}
            <div className="mb-2.5">
              <GoogleButton
                redirectParam={redirectParam}
                disabled={isLoading}
                onError={(err) => setErrors((prev) => ({ ...prev, general: err }))}
              />
            </div>

            {/* Divider: Clean single line with shrink-0 and whitespace-nowrap */}
            <div className="relative flex items-center justify-center my-2.5 w-full">
              <div className="flex-1 border-t border-gray-200" />
              <span className="shrink-0 px-3 text-[10.5px] uppercase tracking-wider text-gray-400 font-medium whitespace-nowrap bg-white select-none">
                Or sign up with email
              </span>
              <div className="flex-1 border-t border-gray-200" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2" noValidate>
              {/* Full Name */}
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-[10.5px] font-semibold text-gray-700 uppercase tracking-wider mb-0.5"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                  <input
                    id="signup-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Jane Doe"
                    disabled={isLoading}
                    className={`w-full pl-9 pr-3 py-1.5 rounded-lg border ${
                      errors.name
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500/15"
                        : "border-gray-300 focus:border-emerald-600 focus:ring-emerald-500/15"
                    } bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-[13px] outline-none focus:ring-3 transition-all shadow-xs`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="signup-email"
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
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    disabled={isLoading}
                    className={`w-full pl-9 pr-3 py-1.5 rounded-lg border ${
                      errors.email
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500/15"
                        : "border-gray-300 focus:border-emerald-600 focus:ring-emerald-500/15"
                    } bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-[13px] outline-none focus:ring-3 transition-all shadow-xs`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signup-password"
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
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="At least 8 characters"
                    disabled={isLoading}
                    className={`w-full pl-9 pr-9 py-1.5 rounded-lg border ${
                      errors.password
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
                {errors.password && (
                  <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="signup-confirm-password"
                  className="block text-[10.5px] font-semibold text-gray-700 uppercase tracking-wider mb-0.5"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                  <input
                    id="signup-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirmPassword)
                        setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                    }}
                    placeholder="Repeat your password"
                    disabled={isLoading}
                    className={`w-full pl-9 pr-9 py-1.5 rounded-lg border ${
                      errors.confirmPassword
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500/15"
                        : "border-gray-300 focus:border-emerald-600 focus:ring-emerald-500/15"
                    } bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-[13px] outline-none focus:ring-3 transition-all shadow-xs`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    tabIndex={-1}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-0.5"
                  >
                    {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-0.5 text-[11px] text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} />
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                id="signup-submit-btn"
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm transition-all shadow-xs active:scale-[0.99] cursor-pointer mt-1"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                    <span>Creating your account…</span>
                  </>
                ) : (
                  <>
                    <span>Sign Up</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </form>

            {/* Already have an account */}
            <p className="text-center text-xs text-gray-500 mt-2.5">
              Already have an account?{" "}
              <Link
                href={loginLink}
                className="font-semibold text-emerald-600 hover:text-emerald-700 underline underline-offset-2 transition-colors"
              >
                Sign in
              </Link>
            </p>

            <p className="text-center text-[10px] text-gray-400 mt-1.5 leading-tight">
              By registering, you agree to TeamOrbit&apos;s{" "}
              <Link href="/terms" className="underline hover:text-gray-600">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-gray-600">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        )}
      </motion.div>

      {/* ── Right Hero Panel ── */}
      <AuthHeroPanel />
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-white">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
        </div>
      }
    >
      <SignUpForm />
    </Suspense>
  );
}
