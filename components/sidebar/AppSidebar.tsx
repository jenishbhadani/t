"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  Inbox,
  Layers,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  Bell,
  Search,
  LogOut,
  FolderKanban,
  Calendar,
  CheckSquare,
  Users,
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
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/inbox", label: "Inbox", icon: Inbox },
    { href: "/my-tasks", label: "My Tasks", icon: CheckSquare },
    { href: "/calendar", label: "Calendar", icon: Calendar },
    { href: "/team", label: "Team", icon: Users },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 248 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex flex-col h-full border-r shrink-0"
      style={{ borderColor: "var(--color-border)", background: "white" }}
    >
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        id="sidebar-toggle-btn"
        className="absolute -right-3.5 top-6 z-10 w-7 h-7 rounded-full bg-white border flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
        style={{ borderColor: "var(--color-border)" }}
      >
        {collapsed ? (
          <ChevronRight size={13} className="text-gray-500" />
        ) : (
          <ChevronLeft size={13} className="text-gray-500" />
        )}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5 border-b" style={{ borderColor: "var(--color-border)" }}>
        <Image
          src="/logo-green.png"
          alt="TeamOrbit Logo"
          width={30}
          height={23}
          className="h-6 w-auto object-contain shrink-0"
          priority
        />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="text-base font-bold text-gray-900 tracking-tight whitespace-nowrap overflow-hidden"
            >
              TeamOrbit
            </motion.span>
          )}
        </AnimatePresence>
      </div>



      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            id={`nav-${label.toLowerCase().replace(/\s/g, "-")}`}
            className={`sidebar-item ${isActive(href) ? "active" : ""}`}
          >
            <Icon size={17} className="shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  className="whitespace-nowrap overflow-hidden text-ellipsis"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}

        {/* Projects section */}
        {!collapsed && (
          <div className="pt-5 pb-1">
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Projects
              </span>
              <button
                id="new-project-btn"
                className="w-5 h-5 rounded flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <Plus size={13} className="text-gray-400" />
              </button>
            </div>

            {projects?.map((project) => (
              <Link
                key={project._id}
                href={`/projects/${project._id}/list`}
                className={`sidebar-item ${isActive(`/projects/${project._id}`) ? "active" : ""}`}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: project.color }}
                />
                <span className="whitespace-nowrap overflow-hidden text-ellipsis text-sm">
                  {project.name}
                </span>
              </Link>
            ))}

            {(!projects || projects.length === 0) && (
              <p className="px-3 py-2 text-xs text-gray-400">No projects yet</p>
            )}
          </div>
        )}
      </nav>

      {/* Bottom user section */}
      <div className="border-t p-3" style={{ borderColor: "var(--color-border)" }}>
        <Link href="/settings" className="sidebar-item mb-1">
          <Settings size={17} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </Link>
        <button
          onClick={() => signOut({ fetchOptions: { onSuccess: () => { window.location.href = "/login"; } } })}
          id="signout-btn"
          className="sidebar-item w-full text-left text-red-500 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={17} className="shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>

        {!collapsed && session?.user && (
          <div className="flex items-center gap-3 mt-3 px-2 py-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
              style={{ background: "linear-gradient(135deg, #4a7c59, #2d5a3d)" }}
            >
              {session.user.name?.[0]?.toUpperCase() || session.user.email?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-gray-800 truncate">
                {session.user.name || "User"}
              </p>
              <p className="text-[10px] text-gray-400 truncate">{session.user.email}</p>
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
