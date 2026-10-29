"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, Mail } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function InviteAcceptancePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = use(params);
  const router = useRouter();
  const { data: session } = useSession();

  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [inviteData, setInviteData] = useState<{
    workspaceId: string;
    workspaceName: string;
    workspaceLogo?: string;
    role: string;
    invitedEmail?: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Email state for shareable invite links where invitedEmail is not preset
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function fetchInvite() {
      try {
        const res = await fetch(`/api/invite/${token}`);
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to load invitation");
        }
        const data = await res.json();
        setInviteData(data);
        if (data.invitedEmail) {
          setEmail(data.invitedEmail);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Invalid invitation");
      } finally {
        setLoading(false);
      }
    }
    fetchInvite();
  }, [token]);

  const handleAccept = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (accepting) return;

    const emailToUse = session?.user?.email || inviteData?.invitedEmail || email.trim();
    if (!session && !emailToUse) {
      setError("Please enter your email to accept the invitation");
      return;
    }

    setAccepting(true);
    setError(null);

    try {
      const res = await fetch(`/api/invite/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailToUse }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to accept invitation");

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        router.push(`/${data.workspaceId}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error accepting invitation");
      setAccepting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0c13] text-[#e2e8f0]">
      <div className="w-full max-w-md bg-[#131622] border border-[#242b3e] rounded-3xl p-8 shadow-2xl text-center space-y-6">
        {/* TeamOrbit Logo */}
        <div className="flex justify-center">
          <Link href="/" className="inline-flex items-center hover:opacity-85 transition-opacity">
            <Image
              src="/logo-green.png"
              alt="TeamOrbit"
              width={48}
              height={48}
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#10b981] border-t-transparent animate-spin" />
            <p className="text-xs text-[#94a3b8]">Loading invitation details...</p>
          </div>
        ) : error ? (
          <div className="py-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#ef4444]/15 border border-[#ef4444]/30 flex items-center justify-center mx-auto text-[#ef4444]">
              <AlertCircle size={24} />
            </div>
            <h2 className="text-lg font-bold text-white">Invitation Error</h2>
            <p className="text-xs text-[#94a3b8]">{error}</p>
            <button
              onClick={() => router.push("/login")}
              className="px-4 py-2 bg-[#1e2334] hover:bg-[#282f44] text-xs font-semibold rounded-xl text-white transition-colors"
            >
              Go to Login
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Workspace Banner */}
            <div className="space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#10b981] to-[#059669] flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-lg">
                {inviteData?.workspaceName.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-white">
                You&apos;ve been invited!
              </h2>
              <p className="text-xs text-[#94a3b8] leading-relaxed">
                You have been invited to join{" "}
                <strong className="text-white font-semibold">{inviteData?.workspaceName}</strong> as a{" "}
                <span className="capitalize font-semibold text-[#10b981]">{inviteData?.role}</span>.
              </p>
            </div>

            {/* If user is already authenticated */}
            {session ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[#1a1e2d] border border-[#262e42] flex items-center justify-center gap-2 text-xs text-[#94a3b8]">
                  <span>Signing in as</span>
                  <strong className="text-white">{session.user.email}</strong>
                </div>

                <button
                  type="button"
                  onClick={() => handleAccept()}
                  disabled={accepting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm rounded-xl shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                >
                  {accepting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Opening Workspace...</span>
                    </>
                  ) : (
                    <>
                      <span>Accept Invitation & Open Workspace</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            ) : inviteData?.invitedEmail ? (
              /* Invited by email: 1-click accept & direct login */
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[#1a1e2d] border border-[#262e42] flex items-center justify-center gap-2 text-xs text-[#94a3b8]">
                  <span>Accepting for</span>
                  <strong className="text-white">{inviteData.invitedEmail}</strong>
                </div>

                <button
                  type="button"
                  onClick={() => handleAccept()}
                  disabled={accepting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm rounded-xl shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                >
                  {accepting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Entering Workspace...</span>
                    </>
                  ) : (
                    <>
                      <span>Accept Invitation & Open Workspace</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* Shareable invite link: prompt for email and 1-click enter */
              <form onSubmit={handleAccept} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                    Your Email Address
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-3 text-[#64748b]" />
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 bg-[#181c2b] border border-[#272f44] rounded-xl text-xs text-white placeholder-[#64748b] outline-none focus:border-[#10b981] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={accepting || !email.trim()}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm rounded-xl shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                >
                  {accepting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Opening Workspace...</span>
                    </>
                  ) : (
                    <>
                      <span>Accept Invitation & Open Workspace</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}

            <button
              onClick={() => router.push("/")}
              className="w-full py-2 text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors cursor-pointer"
            >
              Return to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
