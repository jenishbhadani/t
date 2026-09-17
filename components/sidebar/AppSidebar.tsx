"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Inbox,
  CheckSquare,
  Calendar,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  LogOut,
  FolderKanban,
  Star,
  ChevronDown,
  List,
  LayoutGrid,
} from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface Project {
  _id: string;
  name: string;
  color: string;
}

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const { data: projects } = useSWR<Project[]>("/api/projects", fetcher);

  const navItems = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/inbox", label: "Inbox", icon: Inbox },
    { href: "/my-tasks", label: "My Tasks", icon: CheckSquare },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex flex-col h-full shrink-0 bg-[#111319] border-r border-[#222634] text-[#cbd5e1] z-20"
    >
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        id="sidebar-toggle-btn"
        className="absolute -right-3 top-5 z-30 w-6 h-6 rounded-full bg-[#1e2230] border border-[#2e3448] flex items-center justify-center text-[#94a3b8] hover:text-white shadow-md transition-all"
      >
        {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
      </button>

      {/* Header Dropdown (Matching ClickUp Image 3/4/5) */}
      <div className="flex items-center justify-between px-3.5 py-4 border-b border-[#1e2230]">
        <div className="flex items-center gap-2 overflow-hidden">
          <Star size={14} className="text-[#eab308] shrink-0" />
          <Image
            src="/logo-green.png"
            alt="Logo"
            width={24}
            height={18}
            className="h-5 w-auto object-contain shrink-0"
          />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                className="text-sm font-bold text-white tracking-tight truncate"
              >
                TeamOrbit
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        {!collapsed && <ChevronDown size={14} className="text-[#64748b] shrink-0" />}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2.5 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`clickup-sidebar-item ${isActive(href) ? "active" : ""}`}
          >
            <Icon size={16} className="shrink-0 text-[#94a3b8]" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  className="truncate"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}

        {/* PROJECTS Section (Matching Image 3/4/5) */}
        {!collapsed && (
          <div className="pt-5 pb-1">
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#64748b]">
                PROJECTS
              </span>
              <button
                id="new-project-btn"
                className="w-5 h-5 rounded flex items-center justify-center text-[#64748b] hover:text-white hover:bg-[#1e2230] transition-colors"
              >
                <Plus size={13} />
              </button>
            </div>

            {projects?.map((project) => {
              const projectActive = isActive(`/projects/${project._id}`);

              return (
                <div key={project._id} className="space-y-0.5">
                  <Link
                    href={`/projects/${project._id}/list`}
                    className={`clickup-sidebar-item ${projectActive ? "active" : ""}`}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: project.color || "#10b981" }}
                    />
                    <span className="truncate text-xs font-semibold">{project.name}</span>
                  </Link>

                  {/* Nested Sub-links (List / Board / Calendar) */}
                  {projectActive && (
                    <div className="pl-6 space-y-0.5 text-xs">
                      <Link
                        href={`/projects/${project._id}/list`}
                        className={`clickup-sidebar-item py-1.5 text-xs ${
                          pathname.endsWith("/list") ? "active" : ""
                        }`}
                      >
                        <List size={13} className="shrink-0" />
                        <span>List</span>
                      </Link>
                      <Link
                        href={`/projects/${project._id}/board`}
                        className={`clickup-sidebar-item py-1.5 text-xs ${
                          pathname.endsWith("/board") ? "active" : ""
                        }`}
                      >
                        <LayoutGrid size={13} className="shrink-0" />
                        <span>Board</span>
                      </Link>
                      <button className="clickup-sidebar-item w-full text-left py-1.5 text-xs text-[#64748b]">
                        <Plus size={13} className="shrink-0" />
                        <span>Add list</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {(!projects || projects.length === 0) && (
              <p className="px-3 py-2 text-xs text-[#64748b]">No projects yet</p>
            )}
          </div>
        )}
      </nav>

      {/* Bottom User Section (Matching Image 1 & 2) */}
      <div className="border-t border-[#1e2230] p-2.5 space-y-1">
        <Link href="/settings/members" className="clickup-sidebar-item text-xs">
          <Users size={16} className="shrink-0 text-[#94a3b8]" />
          {!collapsed && <span>Members</span>}
        </Link>

        <Link href="/settings/theme" className="clickup-sidebar-item text-xs">
          <Settings size={16} className="shrink-0 text-[#94a3b8]" />
          {!collapsed && <span>Settings & Theme</span>}
        </Link>

        <button
          onClick={() => signOut({ fetchOptions: { onSuccess: () => { window.location.href = "/login"; } } })}
          className="clickup-sidebar-item w-full text-left text-red-400 hover:text-red-300 hover:bg-[#28181a] text-xs"
        >
          <LogOut size={16} className="shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>

        {!collapsed && session?.user && (
          <div className="flex items-center gap-2.5 mt-2 px-2 py-2 border-t border-[#1e2230] pt-2">
            <div className="w-7 h-7 rounded-full bg-[#10b981] text-black text-[10px] font-bold flex items-center justify-center shrink-0">
              JB
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">
                {session.user.name || "Jenish Bhadani"}
              </p>
              <p className="text-[10px] text-[#64748b] truncate">{session.user.email}</p>
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
