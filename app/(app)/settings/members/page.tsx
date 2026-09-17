"use client";

import { useState } from "react";
import { UserPlus, Search, ChevronDown, Link as LinkIcon, Check, Copy } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function MembersSettingsPage() {
  const { data: session } = useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [inviteLinkEnabled, setInviteLinkEnabled] = useState(false);
  const [copied, setCopied] = useState(false);

  const userName = session?.user?.name || "Jenish Bhadani";
  const userEmail = session?.user?.email || "jenishbhadani2006@gmail.com";

  function handleCopyInvite() {
    navigator.clipboard.writeText("https://teamorbit.app/invite/ws-demo-77182");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Card 1: Members Section (Matching Image 1) */}
      <div className="bg-[#141620] border border-[#242838] rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Members</h2>
            <p className="text-xs text-[#94a3b8] mt-1">1 person in this workspace</p>
          </div>
          <button className="btn-clickup-green py-2 px-4 text-xs font-semibold">
            <UserPlus size={14} /> INVITE
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-2.5 text-[#64748b]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email"
              className="clickup-input pl-9 w-full text-xs bg-[#1a1d2b] border-[#2c3246]"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="clickup-input text-xs bg-[#1a1d2b] border-[#2c3246] text-[#cbd5e1] outline-none cursor-pointer"
          >
            <option value="all">All roles</option>
            <option value="owner">Owner</option>
            <option value="admin">Admin</option>
            <option value="member">Member</option>
          </select>
        </div>

        {/* Members Table */}
        <div className="border border-[#242838] rounded-xl overflow-hidden mt-4">
          <table className="clickup-table">
            <thead>
              <tr className="bg-[#181b28]">
                <th>MEMBER</th>
                <th>ROLE</th>
                <th>JOINED</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#2a3045] border border-[#3b4360] flex items-center justify-center text-xs font-bold text-white">
                      JB
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {userName} <span className="text-[#94a3b8] font-normal">(you)</span>
                      </p>
                      <p className="text-[11px] text-[#94a3b8]">{userEmail}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="text-xs font-bold text-white">Owner</span>
                </td>
                <td className="text-xs text-[#94a3b8]">Aug 7, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Card 2: Invite via link (Matching Image 1) */}
      <div className="bg-[#141620] border border-[#242838] rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl font-bold text-white">Invite via link</h2>
          <p className="text-xs text-[#94a3b8] mt-1 max-w-2xl leading-relaxed">
            Anyone with this link can join the workspace after signing in. It never expires &mdash; disable or regenerate it at any time.
          </p>
        </div>

        {inviteLinkEnabled ? (
          <div className="flex items-center gap-3 pt-2">
            <input
              type="text"
              readOnly
              value="https://teamorbit.app/invite/ws-demo-77182"
              className="flex-1 bg-[#1a1d2b] border border-[#2c3246] text-xs text-white px-3 py-2 rounded-xl"
            />
            <button
              onClick={handleCopyInvite}
              className="btn-clickup-green py-2 px-4 text-xs font-semibold"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "COPIED" : "COPY LINK"}
            </button>
          </div>
        ) : (
          <div className="pt-2">
            <button
              onClick={() => setInviteLinkEnabled(true)}
              className="btn-clickup-green py-2 px-4 text-xs font-semibold"
            >
              <LinkIcon size={14} /> ENABLE INVITE LINK
            </button>
          </div>
        )}
      </div>

      {/* Card 3: Pending invites (Matching Image 1) */}
      <div className="bg-[#141620] border border-[#242838] rounded-2xl p-6 shadow-sm space-y-2">
        <h2 className="text-xl font-bold text-white">Pending invites</h2>
        <p className="text-xs text-[#94a3b8]">No outstanding invites.</p>
      </div>
    </div>
  );
}
