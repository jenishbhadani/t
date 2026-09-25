"use client";

import { use } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useSWR from "swr";
import {
  LayoutGrid,
  List,
  Calendar,
  Flame,
  Lock,
  FolderKanban,
} from "lucide-react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function SpaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ workspaceId: string; spaceId: string }>;
}) {
  const { workspaceId, spaceId } = use(params);
  const pathname = usePathname();

  const { data: space } = useSWR(`/api/workspaces/${workspaceId}/spaces/${spaceId}`, fetcher);

  const tabs = [
    { href: `/${workspaceId}/${spaceId}/board`, label: "Board", icon: LayoutGrid },
    { href: `/${workspaceId}/${spaceId}/list`, label: "List", icon: List },
    { href: `/${workspaceId}/${spaceId}/calendar`, label: "Calendar", icon: Calendar },
    { href: `/${workspaceId}/${spaceId}/sprint`, label: "Sprints", icon: Flame },
  ];

  return (
    <div className="flex flex-col flex-1 h-full select-none overflow-hidden">
      {/* Space Header Bar */}
      <div className="px-6 pt-5 pb-0 bg-[#0e1017] border-b border-[#1c2130] shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-md text-sm shrink-0"
              style={{ backgroundColor: space?.color || "#6366f1" }}
            >
              {space?.name ? space.name.charAt(0).toUpperCase() : <FolderKanban size={18} />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-tight">
                  {space?.name || "Space"}
                </h1>
                {space?.isPrivate && (
                  <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-[#1e2334] text-[#94a3b8]">
                    <Lock size={10} />
                    <span>Private</span>
                  </span>
                )}
              </div>
              {space?.description && (
                <p className="text-[11px] text-[#64748b] truncate max-w-md">
                  {space.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* View Mode Switcher Tabs */}
        <div className="flex items-center gap-1">
          {tabs.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-t-xl transition-all border-b-2 ${
                  isActive
                    ? "text-[#10b981] border-[#10b981] bg-[#141724]"
                    : "text-[#94a3b8] border-transparent hover:text-white hover:bg-[#131622]"
                }`}
              >
                <Icon size={14} />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 overflow-auto bg-[#0a0c12] p-6">{children}</div>
    </div>
  );
}
