"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Palette, Shield, Sliders } from "lucide-react";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const settingsTabs = [
    { href: "/settings/general", label: "General", icon: Sliders },
    { href: "/settings/members", label: "Members", icon: Users },
    { href: "/settings/theme", label: "Theme", icon: Palette },
    { href: "/settings/security", label: "Security", icon: Shield },
  ];

  return (
    <div className="min-h-full flex bg-[#0b0c10] text-[#e2e8f0] p-6 gap-8">
      {/* Settings Navigation Sidebar (Matching Image 1 & Image 2) */}
      <div className="w-56 shrink-0 space-y-1">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748b] px-3 mb-3">
          Workspace Settings
        </h2>
        {settingsTabs.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href === "/settings/members" && pathname === "/settings");

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#1f2334] text-white font-semibold border border-[#2d3348]"
                  : "text-[#94a3b8] hover:text-white hover:bg-[#161824]"
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>

      {/* Main Settings Body */}
      <div className="flex-1 max-w-4xl space-y-6">{children}</div>
    </div>
  );
}
