"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Kanban,
  ListFilter,
  Flame,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Users,
  BarChart3,
  ChevronDown,
  Star,
  Check,
  LayoutGrid,
  Clock,
  Layers,
  Sliders,
  FolderKanban,
  Workflow,
  HelpCircle,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

interface LandingPageProps {
  session?: any;
}

export function LandingPage({ session }: LandingPageProps) {
  const [activeTab, setActiveTab] = useState<"kanban" | "list" | "sprints" | "calendar">("kanban");
  const [workflowTab, setWorkflowTab] = useState<"engineering" | "product" | "design" | "operations">("engineering");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const faqs = [
    {
      q: "What makes TeamOrbit different from other project management tools?",
      a: "TeamOrbit is engineered for velocity. Unlike legacy, cluttered tools like Jira or heavy suites that lag under load, TeamOrbit loads in under 100ms, natively connects Sprints and Kanban boards, and features real-time Server-Sent Events (SSE) synchronization. Plus, you get customizable workspace themes and high-contrast dark modes out of the box.",
    },
    {
      q: "Is TeamOrbit really free to start?",
      a: "Yes! Our Free Starter tier is free forever. It includes unlimited tasks, up to 5 team members, Kanban boards, and hierarchical list views with zero credit card required to sign up.",
    },
    {
      q: "Can I invite external clients and contractors to specific spaces?",
      a: "Absolutely. TeamOrbit provides granular workspace and space-level permission controls (Owner, Admin, Member, and Guest). You can safely invite external partners into individual spaces without revealing your internal workspace folders.",
    },
    {
      q: "What authentication methods are supported?",
      a: "We support one-click Google OAuth, passwordless Email Magic Links, and secure email + password authentication powered by Better Auth.",
    },
    {
      q: "How does real-time synchronization work?",
      a: "TeamOrbit uses high-efficiency Server-Sent Events (SSE) to push status updates, task reordering, comments, and notifications instantly across all connected teammates without having to refresh the page.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#f8fafc] selection:bg-emerald-500/30 selection:text-emerald-300 font-sans overflow-x-hidden">
      {/* ── Background Ambient Glows ── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-emerald-600/12 blur-[140px] rounded-full" />
        <div className="absolute top-[35%] -left-48 w-[600px] h-[500px] bg-emerald-500/8 blur-[150px] rounded-full" />
        <div className="absolute top-[65%] -right-48 w-[600px] h-[500px] bg-teal-500/8 blur-[150px] rounded-full" />
      </div>

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0b0c10]/80 border-b border-[#272b3a]/70 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center p-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:border-emerald-500/40 transition-colors">
              <Image
                src="/logo-green.png"
                alt="TeamOrbit Logo"
                width={28}
                height={22}
                className="h-6 w-auto object-contain shrink-0 group-hover:scale-105 transition-transform"
                priority
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                TeamOrbit
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                v2.0
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94a3b8]">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#views" className="hover:text-white transition-colors">Views</a>
            <a href="#workflows" className="hover:text-white transition-colors">Solutions</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-all shadow-lg shadow-emerald-950/40 hover:shadow-emerald-900/50"
              >
                <span>Go to Workspace</span>
                <ArrowRight size={14} />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#cbd5e1] hover:text-white hover:bg-[#171a23] transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-semibold text-sm transition-all shadow-md shadow-emerald-950/40 hover:shadow-emerald-900/50 hover:scale-[1.02] active:scale-[0.99]"
                >
                  <span>Get Started Free</span>
                  <ArrowRight size={14} />
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#171a23] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-[#272b3a] bg-[#0b0c10]/95 px-4 py-4 space-y-3"
            >
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-gray-300 hover:text-white"
              >
                Features
              </a>
              <a
                href="#views"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-gray-300 hover:text-white"
              >
                Views
              </a>
              <a
                href="#workflows"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-gray-300 hover:text-white"
              >
                Solutions
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-gray-300 hover:text-white"
              >
                Pricing
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-gray-300 hover:text-white"
              >
                FAQ
              </a>
              <div className="pt-2 border-t border-[#272b3a] flex flex-col gap-2">
                <Link
                  href="/login"
                  className="w-full text-center py-2 text-sm font-medium rounded-lg bg-[#171a23] text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="w-full text-center py-2 text-sm font-semibold rounded-lg bg-emerald-600 text-white"
                >
                  Get Started Free
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Main Hero Section ── */}
      <section className="relative pt-16 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium mb-6 hover:bg-emerald-500/15 transition-colors cursor-default"
          >
            <Sparkles size={13} className="text-emerald-400 animate-pulse" />
            <span>Introducing TeamOrbit v2.0 — ClickUp-Grade Project Management</span>
            <span className="text-emerald-500/60">•</span>
            <span className="text-emerald-300 font-semibold flex items-center gap-0.5">
              Explore What&apos;s New <ArrowRight size={11} />
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12]"
          >
            One platform to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-200">replace them all.</span>
            <br />
            Plan, sprint, and ship together.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-[#94a3b8] max-w-2xl mx-auto leading-relaxed"
          >
            TeamOrbit unifies agile sprint planning, visual Kanban boards, nested task hierarchies, and instant real-time synchronization into one hyper-fast workspace built for modern engineering and product teams.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/sign-up"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-base shadow-xl shadow-emerald-950/60 hover:shadow-emerald-900/70 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Start Free with Email</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#171a23] hover:bg-[#212532] text-[#e2e8f0] font-semibold text-base border border-[#272b3a] hover:border-gray-600 transition-all"
            >
              <span>Sign in to Workspace</span>
            </Link>
          </motion.div>

          {/* Trust points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#64748b]"
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-500" />
              Free forever for small teams
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-500" />
              Instant 30-second setup
            </span>
          </motion.div>
        </div>

        {/* ── Interactive Hero Product Showcase / App Window ── */}
        <motion.div
          id="views"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-14 max-w-6xl mx-auto"
        >
          {/* View Tab Switcher */}
          <div className="flex items-center justify-center mb-4">
            <div className="inline-flex p-1 rounded-xl bg-[#131622] border border-[#272b3a] shadow-inner">
              <button
                type="button"
                onClick={() => setActiveTab("kanban")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "kanban"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-[#94a3b8] hover:text-white"
                }`}
              >
                <Kanban size={15} />
                <span>Kanban Board</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("list")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "list"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-[#94a3b8] hover:text-white"
                }`}
              >
                <ListFilter size={15} />
                <span>Hierarchical List</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("sprints")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "sprints"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-[#94a3b8] hover:text-white"
                }`}
              >
                <Flame size={15} />
                <span>Sprints & Burndown</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("calendar")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "calendar"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-[#94a3b8] hover:text-white"
                }`}
              >
                <Calendar size={15} />
                <span>Timeline & Calendar</span>
              </button>
            </div>
          </div>

          {/* App Window Chrome */}
          <div className="relative rounded-2xl bg-[#111319] border border-[#272b3a] shadow-2xl shadow-black/80 overflow-hidden group">
            {/* Window Header Bar */}
            <div className="h-11 px-4 bg-[#171a23] border-b border-[#272b3a] flex items-center justify-between">
              {/* Window controls */}
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ef4444]/80" />
                <div className="w-3 h-3 rounded-full bg-[#eab308]/80" />
                <div className="w-3 h-3 rounded-full bg-[#10b981]/80" />
                <div className="ml-3 hidden sm:flex items-center gap-1.5 text-xs text-[#94a3b8]">
                  <span className="font-semibold text-gray-300">Acme Workspace</span>
                  <span>/</span>
                  <span>Engineering</span>
                  <span>/</span>
                  <span className="text-emerald-400 font-medium">Sprint 14 (Active)</span>
                </div>
              </div>

              {/* Status pill */}
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Sync Active
                </span>
                <span className="hidden sm:inline-block text-xs text-[#64748b]">14 tasks in sprint</span>
              </div>
            </div>

            {/* Simulated Workspace Content */}
            <div className="p-4 sm:p-6 bg-[#0b0c10] min-h-[380px] sm:min-h-[440px] overflow-x-auto">
              {/* Tab 1: Kanban Board */}
              {activeTab === "kanban" && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 min-w-[760px]">
                  {/* Column 1: To Do */}
                  <div className="bg-[#171a23]/60 rounded-xl p-3 border border-[#272b3a]/70 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-[#272b3a]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#94a3b8]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">To Do</span>
                        <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-[#272b3a] text-gray-400 font-semibold">
                          3
                        </span>
                      </div>
                    </div>

                    {/* Task Card 1 */}
                    <div className="p-3 rounded-lg bg-[#1c1f2b] border border-[#272b3a] hover:border-emerald-500/50 transition-all shadow-sm">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono text-[#64748b]">#ORB-108</span>
                        <span className="px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 font-medium text-[10px]">
                          Frontend
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white leading-snug">
                        Implement Space-level avatar and color picker
                      </h4>
                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#272b3a]/60 text-[11px] text-[#94a3b8]">
                        <span className="flex items-center gap-1 text-emerald-400">
                          <CheckCircle2 size={12} /> 2/3
                        </span>
                        <span className="font-medium text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded text-[10px]">
                          Medium
                        </span>
                      </div>
                    </div>

                    {/* Task Card 2 */}
                    <div className="p-3 rounded-lg bg-[#1c1f2b] border border-[#272b3a] hover:border-emerald-500/50 transition-all shadow-sm">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono text-[#64748b]">#ORB-109</span>
                        <span className="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-400 font-medium text-[10px]">
                          Design
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white leading-snug">
                        Audit high-contrast theme tokens for ClickUp feel
                      </h4>
                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#272b3a]/60 text-[11px] text-[#94a3b8]">
                        <span>Oct 24</span>
                        <span className="font-medium text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded text-[10px]">
                          Low
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: In Progress */}
                  <div className="bg-[#171a23]/60 rounded-xl p-3 border border-[#272b3a]/70 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-[#272b3a]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">In Progress</span>
                        <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-[#272b3a] text-blue-400 font-semibold">
                          2
                        </span>
                      </div>
                    </div>

                    {/* Task Card 3 */}
                    <div className="p-3 rounded-lg bg-[#1c1f2b] border border-blue-500/30 hover:border-blue-500/60 transition-all shadow-sm">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono text-[#64748b]">#ORB-102</span>
                        <span className="px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 font-medium text-[10px]">
                          Urgent
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white leading-snug">
                        SSE Real-Time live listener connection resilience
                      </h4>
                      <div className="mt-2.5 w-full bg-[#272b3a] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-[70%]" />
                      </div>
                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#272b3a]/60 text-[11px] text-[#94a3b8]">
                        <span className="text-blue-400 font-medium">Sprint 14</span>
                        <span className="font-bold text-white">5 pts</span>
                      </div>
                    </div>

                    {/* Task Card 4 */}
                    <div className="p-3 rounded-lg bg-[#1c1f2b] border border-[#272b3a] hover:border-emerald-500/50 transition-all shadow-sm">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono text-[#64748b]">#ORB-104</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-medium text-[10px]">
                          Backend
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white leading-snug">
                        Agenda cron worker auto-closing expired sprints
                      </h4>
                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#272b3a]/60 text-[11px] text-[#94a3b8]">
                        <span>Today</span>
                        <span className="font-bold text-white">3 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Review */}
                  <div className="bg-[#171a23]/60 rounded-xl p-3 border border-[#272b3a]/70 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-[#272b3a]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">In Review</span>
                        <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-[#272b3a] text-purple-400 font-semibold">
                          1
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-[#1c1f2b] border border-purple-500/30 hover:border-purple-500/60 transition-all shadow-sm">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono text-[#64748b]">#ORB-97</span>
                        <span className="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-400 font-medium text-[10px]">
                          Review
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white leading-snug">
                        Invite token acceptance & member table actions
                      </h4>
                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#272b3a]/60 text-[11px] text-[#94a3b8]">
                        <span className="text-purple-300">PR #42</span>
                        <span className="font-bold text-white">8 pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Column 4: Done */}
                  <div className="bg-[#171a23]/60 rounded-xl p-3 border border-[#272b3a]/70 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-[#272b3a]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-300">Done</span>
                        <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">
                          8
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-[#1c1f2b] border border-emerald-500/30 opacity-90 transition-all shadow-sm">
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono text-[#64748b]">#ORB-88</span>
                        <span className="text-emerald-400 font-medium text-[10px] flex items-center gap-1">
                          <Check size={11} /> Shipped
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white line-through text-gray-400 leading-snug">
                        ClickUp-inspired dark palette and mint accents
                      </h4>
                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#272b3a]/60 text-[11px] text-[#64748b]">
                        <span>Yesterday</span>
                        <span className="font-bold text-emerald-400">5 pts</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Hierarchical List */}
              {activeTab === "list" && (
                <div className="space-y-3 min-w-[700px]">
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-400 px-3 py-2 border-b border-[#272b3a]">
                    <div className="w-[45%]">Task Title</div>
                    <div className="w-[18%]">Assignee</div>
                    <div className="w-[15%]">Priority</div>
                    <div className="w-[12%]">Story Pts</div>
                    <div className="w-[10%] text-right">Status</div>
                  </div>

                  {/* List Item 1 */}
                  <div className="flex items-center justify-between text-xs px-3 py-2.5 rounded-lg bg-[#1c1f2b] border border-[#272b3a] hover:border-emerald-500/40 transition-colors">
                    <div className="w-[45%] flex items-center gap-2.5 font-medium text-white">
                      <input type="checkbox" className="rounded accent-emerald-500 cursor-pointer" />
                      <span>Implement unified workspace switcher dropdown</span>
                    </div>
                    <div className="w-[18%] flex items-center gap-1.5 text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px] font-bold">
                        JB
                      </div>
                      <span className="truncate">Jenish B.</span>
                    </div>
                    <div className="w-[15%]">
                      <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-400 text-[10.5px] font-semibold">
                        Urgent
                      </span>
                    </div>
                    <div className="w-[12%] font-mono text-gray-300">5 pts</div>
                    <div className="w-[10%] text-right">
                      <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-[10.5px] font-medium">
                        Active
                      </span>
                    </div>
                  </div>

                  {/* List Item 2 */}
                  <div className="flex items-center justify-between text-xs px-3 py-2.5 rounded-lg bg-[#1c1f2b] border border-[#272b3a] hover:border-emerald-500/40 transition-colors">
                    <div className="w-[45%] flex items-center gap-2.5 font-medium text-white">
                      <input type="checkbox" className="rounded accent-emerald-500 cursor-pointer" />
                      <span>Multi-channel notification preferences matrix</span>
                    </div>
                    <div className="w-[18%] flex items-center gap-1.5 text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-purple-700 text-white flex items-center justify-center text-[10px] font-bold">
                        AL
                      </div>
                      <span className="truncate">Alex L.</span>
                    </div>
                    <div className="w-[15%]">
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[10.5px] font-semibold">
                        High
                      </span>
                    </div>
                    <div className="w-[12%] font-mono text-gray-300">8 pts</div>
                    <div className="w-[10%] text-right">
                      <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-400 text-[10.5px] font-medium">
                        Review
                      </span>
                    </div>
                  </div>

                  {/* List Item 3 */}
                  <div className="flex items-center justify-between text-xs px-3 py-2.5 rounded-lg bg-[#1c1f2b] border border-[#272b3a] hover:border-emerald-500/40 transition-colors">
                    <div className="w-[45%] flex items-center gap-2.5 font-medium text-gray-300 line-through">
                      <input type="checkbox" defaultChecked className="rounded accent-emerald-500 cursor-pointer" />
                      <span>ClickUp-style high-contrast layout and styling</span>
                    </div>
                    <div className="w-[18%] flex items-center gap-1.5 text-gray-400">
                      <div className="w-5 h-5 rounded-full bg-teal-700 text-white flex items-center justify-center text-[10px] font-bold">
                        SK
                      </div>
                      <span className="truncate">Sarah K.</span>
                    </div>
                    <div className="w-[15%]">
                      <span className="px-2 py-0.5 rounded bg-gray-500/15 text-gray-400 text-[10.5px] font-semibold">
                        Normal
                      </span>
                    </div>
                    <div className="w-[12%] font-mono text-gray-400">3 pts</div>
                    <div className="w-[10%] text-right">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10.5px] font-semibold">
                        Done
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Sprints & Burndown */}
              {activeTab === "sprints" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 min-w-[700px]">
                  {/* Burndown summary */}
                  <div className="p-4 rounded-xl bg-[#1c1f2b] border border-[#272b3a] lg:col-span-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Sprint Health</span>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                        On Track
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">Sprint 14: Core Engine</h3>
                    <p className="text-xs text-[#94a3b8] leading-relaxed">
                      Ends in 4 days. 34 of 42 story points completed. Velocity trending 12% above average.
                    </p>
                    <div className="pt-2">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Sprint Completion</span>
                        <span className="text-emerald-400 font-bold">81%</span>
                      </div>
                      <div className="w-full bg-[#272b3a] h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[81%]" />
                      </div>
                    </div>
                  </div>

                  {/* Burndown visual chart */}
                  <div className="p-4 rounded-xl bg-[#1c1f2b] border border-[#272b3a] lg:col-span-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="font-semibold text-gray-300">Sprint Burndown Curve (Ideal vs Actual)</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-[11px] text-gray-400">
                          <span className="w-2.5 h-0.5 bg-gray-500" /> Ideal
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                          <span className="w-2.5 h-0.5 bg-emerald-400" /> Actual
                        </span>
                      </div>
                    </div>

                    <div className="h-44 w-full flex items-end justify-between gap-2 px-2 pb-2 border-b border-l border-[#272b3a]">
                      {[42, 38, 32, 28, 22, 16, 12, 8].map((pts, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                          <span className="text-[10px] text-gray-400 font-mono">{pts}p</span>
                          <div
                            style={{ height: `${(pts / 42) * 120}px` }}
                            className="w-full max-w-[28px] rounded-t bg-gradient-to-t from-emerald-600/40 to-emerald-400"
                          />
                          <span className="text-[10px] text-gray-500">Day {i + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Calendar & Timeline */}
              {activeTab === "calendar" && (
                <div className="p-4 rounded-xl bg-[#1c1f2b] border border-[#272b3a] min-w-[700px] space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-300 pb-2 border-b border-[#272b3a]">
                    <span className="font-bold text-white text-sm">October 2026 — Milestone Roadmap</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#272b3a] text-gray-300 font-medium">Month</span>
                      <span className="px-2 py-0.5 rounded text-gray-400">Week</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-24 text-gray-400 font-mono">Oct 12 - 16</span>
                      <div className="flex-1 p-2 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-300 font-medium">
                        Space Management APIs & Member Transfer Flow
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-24 text-gray-400 font-mono">Oct 17 - 21</span>
                      <div className="flex-1 p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium">
                        Sprint Burndown Engine & Agenda Worker Auto-Closer
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-24 text-gray-400 font-mono">Oct 22 - 28</span>
                      <div className="flex-1 p-2 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-300 font-medium">
                        SSE Real-Time Stream Notification Inboxes & Digest Emails
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Social Proof / Metric Numbers ── */}
      <section className="border-y border-[#272b3a]/70 bg-[#111319]/50 py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-[2.5px] text-[#64748b] mb-8">
            Engineered for high-performing engineering and product teams worldwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-xl bg-[#171a23]/40 border border-[#272b3a]/60">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">10,000+</div>
              <div className="text-xs text-[#94a3b8] mt-1 font-medium">Active Workspaces</div>
            </div>
            <div className="p-4 rounded-xl bg-[#171a23]/40 border border-[#272b3a]/60">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">&lt; 100ms</div>
              <div className="text-xs text-[#94a3b8] mt-1 font-medium">Action Response Latency</div>
            </div>
            <div className="p-4 rounded-xl bg-[#171a23]/40 border border-[#272b3a]/60">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">99.99%</div>
              <div className="text-xs text-[#94a3b8] mt-1 font-medium">Uptime Reliability</div>
            </div>
            <div className="p-4 rounded-xl bg-[#171a23]/40 border border-[#272b3a]/60">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">4.9 / 5</div>
              <div className="text-xs text-[#94a3b8] mt-1 font-medium">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bento Grid Core Features ── */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[2.5px] text-emerald-400">
            Uncompromising Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Built from the ground up to replace fragmented productivity stacks
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-3">
            Stop switching between Jira, Trello, and disconnected spreadsheets. TeamOrbit gives you unified spaces, agile workflows, and real-time clarity.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Large Span */}
          <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-[#171a23] to-[#111319] border border-[#272b3a] p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/25">
                <Flame size={20} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Agile Sprints & Automatic Rollover</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed max-w-xl">
                Define sprint goals, assign story points, monitor burndown charts, and let TeamOrbit automatically roll over unfinished tasks into the next sprint when the deadline arrives.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#272b3a]/70 flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-[#1c1f2b] text-gray-300 border border-[#272b3a]">
                Story Point Velocity
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#1c1f2b] text-gray-300 border border-[#272b3a]">
                Burndown Charts
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#1c1f2b] text-gray-300 border border-[#272b3a]">
                Backlog Grooming
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Agenda Automated Workers
              </span>
            </div>
          </div>

          {/* Card 2: SSE Realtime */}
          <div className="rounded-2xl bg-gradient-to-br from-[#171a23] to-[#111319] border border-[#272b3a] p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/25">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Real-Time Sync (SSE)</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Experience instant card movements and comments pushed directly through Server-Sent Events with zero lag and no refresh required.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-[#272b3a]/70 text-xs text-blue-400 font-semibold flex items-center gap-1">
              <span>Instant live updates</span>
              <ArrowRight size={13} />
            </div>
          </div>

          {/* Card 3: Deep Customization & ClickUp Themes */}
          <div className="rounded-2xl bg-gradient-to-br from-[#171a23] to-[#111319] border border-[#272b3a] p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center mb-4 border border-purple-500/25">
                <Sliders size={20} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">10+ Themes & Dark Mode</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                ClickUp-inspired high-contrast dark mode with 10 hand-curated accent colors (Mint, Purple, Sky Blue, Sunset Pink, Amber, and more).
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-[#272b3a]/70 flex items-center gap-2">
              {["#10b981", "#7b68ee", "#0ea5e9", "#ec4899", "#ea580c", "#0d9488"].map((c) => (
                <div key={c} style={{ backgroundColor: c }} className="w-5 h-5 rounded-full shadow-sm" />
              ))}
            </div>
          </div>

          {/* Card 4: Hierarchical Spaces & Folders */}
          <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-[#171a23] to-[#111319] border border-[#272b3a] p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-teal-500/15 text-teal-400 flex items-center justify-center mb-4 border border-teal-500/25">
                <Layers size={20} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Spaces, Folders & Hierarchical Lists</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed max-w-xl">
                Scale cleanly from an early-stage startup to a multi-department organization. Create dedicated Spaces for Engineering, Marketing, Product, and Sales with custom member permissions.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-[#272b3a]/70 flex items-center gap-4 text-xs text-[#94a3b8]">
              <span className="flex items-center gap-1.5 text-white">
                <Shield size={14} className="text-teal-400" /> Granular Access Roles
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-white">
                <Users size={14} className="text-teal-400" /> Shareable Invite Links
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive Solutions / Workflows by Team ── */}
      <section id="workflows" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#272b3a]/60 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[2px] text-emerald-400">Tailored Solutions</span>
          <h2 className="text-3xl font-extrabold text-white mt-1">Built for how cross-functional teams work</h2>
        </div>

        {/* Workflow Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
          {(
            [
              { id: "engineering", label: "Engineering", icon: Workflow },
              { id: "product", label: "Product Management", icon: BarChart3 },
              { id: "design", label: "Design & UX", icon: LayoutGrid },
              { id: "operations", label: "Leadership & Ops", icon: Users },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setWorkflowTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                workflowTab === t.id
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                  : "bg-[#171a23] text-gray-400 hover:text-white border border-[#272b3a]"
              }`}
            >
              <t.icon size={15} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Workflow Content */}
        <div className="rounded-2xl bg-[#111319] border border-[#272b3a] p-8 max-w-4xl mx-auto shadow-xl">
          {workflowTab === "engineering" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Continuous sprint velocity without Jira fatigue</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Plan two-week sprints, track PR reviews, assign story points, and monitor automated burndown charts in an interface that never lags.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Automated sprint rollover
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Story point velocity tracking
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Code review & bug pipelines
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Subtask dependency graphs
                </li>
              </ul>
            </div>
          )}

          {workflowTab === "product" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Transform quarterly roadmaps into executable tasks</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Bridge the gap between strategic vision and developer tickets. Maintain a clear backlog, align priorities with impact matrices, and keep stakeholders informed.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Strategic roadmap timelines
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Priority matrix scoring
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Rich markdown specs with media
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Cross-space dependencies
                </li>
              </ul>
            </div>
          )}

          {workflowTab === "design" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Visual design pipelines and seamless asset handoffs</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Streamline Figma handoffs, gather constructive feedback with threaded comments, and ensure every visual asset matches production specifications.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Drag-and-drop design stages
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> High-res attachment galleries
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Real-time design review threads
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Curated color themes
                </li>
              </ul>
            </div>
          )}

          {workflowTab === "operations" && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Company-wide transparency and operational alignment</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Gain instant high-level visibility across all active projects, track team workload distribution, and eliminate status meeting overhead.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300 pt-2">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Daily digest email updates
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Workspace-wide member roles
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Space ownership transfer
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400" /> Immutable audit histories
                </li>
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[2px] text-emerald-400">Loved by Builders</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Why teams are migrating to TeamOrbit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#171a23]/60 border border-[#272b3a] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-gray-300 italic leading-relaxed">
                &ldquo;TeamOrbit felt like ClickUp if it were rewritten from scratch in Next.js and stripped of every bit of bloat. Our sprint planning meetings cut down from 90 minutes to 25.&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#272b3a] flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
                MR
              </div>
              <div>
                <div className="text-xs font-bold text-white">Marcus Ramos</div>
                <div className="text-[11px] text-[#94a3b8]">VP of Engineering, HyperScale</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#171a23]/60 border border-[#272b3a] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-gray-300 italic leading-relaxed">
                &ldquo;The real-time SSE updates are buttery smooth. When an engineer moves a task to review on the Kanban board, it reflects immediately for the whole squad without any lag.&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#272b3a] flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs">
                EL
              </div>
              <div>
                <div className="text-xs font-bold text-white">Elena Liu</div>
                <div className="text-[11px] text-[#94a3b8]">Staff Product Lead, DevSphere</div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#171a23]/60 border border-[#272b3a] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-gray-300 italic leading-relaxed">
                &ldquo;The dark mode styling is stunning. Most enterprise project management tools look like Excel spreadsheets from 2010. TeamOrbit feels like a modern developer instrument.&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#272b3a] flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-teal-700 text-white flex items-center justify-center font-bold text-xs">
                DK
              </div>
              <div>
                <div className="text-xs font-bold text-white">Devon Kovacs</div>
                <div className="text-[11px] text-[#94a3b8]">Founder, CloudScale Studio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Transparent Pricing ── */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#272b3a]/70 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[2px] text-emerald-400">Simple & Predictable</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Transparent pricing for ambitious teams
          </h2>
          <p className="text-sm text-[#94a3b8] mt-2">
            No surprise add-ons. Start free with up to 5 members and upgrade when your team scales.
          </p>

          {/* Billing cycle toggle */}
          <div className="mt-6 inline-flex items-center gap-3 p-1 rounded-xl bg-[#171a23] border border-[#272b3a]">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                billingCycle === "monthly" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                billingCycle === "annual" ? "bg-emerald-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] bg-emerald-400 text-black px-1.5 py-0.2 rounded font-bold uppercase">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Plan 1: Free */}
          <div className="p-7 rounded-2xl bg-[#111319] border border-[#272b3a] flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Starter</div>
              <h3 className="text-2xl font-bold text-white mb-2">Free Forever</h3>
              <p className="text-xs text-[#94a3b8] mb-6">
                Perfect for early-stage squads and side projects looking to get organized.
              </p>
              <div className="text-3xl font-extrabold text-white mb-6">
                $0 <span className="text-xs font-normal text-gray-400">/ user / mo</span>
              </div>
              <ul className="space-y-3 text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Unlimited tasks & spaces
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Up to 5 workspace members
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Kanban boards & List views
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Real-time notification inbox
                </li>
              </ul>
            </div>
            <Link
              href="/sign-up"
              className="mt-8 w-full py-2.5 rounded-xl bg-[#171a23] hover:bg-[#212532] text-white text-center text-xs font-bold border border-[#272b3a] transition-all block"
            >
              Get Started Free
            </Link>
          </div>

          {/* Plan 2: Pro (Highlighted) */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#1a2322] to-[#11161a] border-2 border-emerald-500/80 flex flex-col justify-between shadow-2xl shadow-emerald-950/60 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-emerald-500 text-black text-[10.5px] font-bold uppercase tracking-wider shadow">
              Most Popular
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Pro Team</div>
              <h3 className="text-2xl font-bold text-white mb-2">Power Sprints</h3>
              <p className="text-xs text-[#94a3b8] mb-6">
                For fast-growing engineering teams requiring sprint agility and velocity analytics.
              </p>
              <div className="text-3xl font-extrabold text-white mb-6">
                {billingCycle === "annual" ? "$8" : "$10"}{" "}
                <span className="text-xs font-normal text-gray-400">/ user / mo</span>
              </div>
              <ul className="space-y-3 text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Unlimited workspace members
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Full Sprint Engine & Burndown Charts
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Automated task rollover & Agenda workers
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Server-Sent Events (SSE) live sync
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> 10+ custom workspace colorways
                </li>
              </ul>
            </div>
            <Link
              href="/sign-up"
              className="mt-8 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-center text-xs font-bold shadow-lg shadow-emerald-950/50 transition-all block"
            >
              Start 14-Day Free Pro Trial
            </Link>
          </div>

          {/* Plan 3: Enterprise */}
          <div className="p-7 rounded-2xl bg-[#111319] border border-[#272b3a] flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Enterprise</div>
              <h3 className="text-2xl font-bold text-white mb-2">Scale & Security</h3>
              <p className="text-xs text-[#94a3b8] mb-6">
                Custom requirements, SAML SSO, audit logs, and dedicated account support.
              </p>
              <div className="text-3xl font-extrabold text-white mb-6">
                Custom <span className="text-xs font-normal text-gray-400">contract</span>
              </div>
              <ul className="space-y-3 text-xs text-gray-300">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Single Sign-On (SAML / Okta)
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> 99.99% uptime SLA guarantee
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Dedicated success manager
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-400 shrink-0" /> Custom data retention policies
                </li>
              </ul>
            </div>
            <a
              href="mailto:support@teamorbit.com"
              className="mt-8 w-full py-2.5 rounded-xl bg-[#171a23] hover:bg-[#212532] text-white text-center text-xs font-bold border border-[#272b3a] transition-all block"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ Accordion ── */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-[#272b3a]/70 relative z-10">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[2px] text-emerald-400">Got Questions?</span>
          <h2 className="text-3xl font-extrabold text-white mt-1">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-xl bg-[#111319] border border-[#272b3a] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between text-sm sm:text-base font-semibold text-white hover:text-emerald-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 transition-transform duration-200 text-gray-400 ${
                      isOpen ? "rotate-180 text-emerald-400" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-5 pb-4 text-xs sm:text-sm text-[#94a3b8] leading-relaxed border-t border-[#272b3a]/50 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Radiant Final Call-to-Action ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#131c19] to-teal-950/60 border border-emerald-500/40 p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl shadow-emerald-950/60">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.15),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to ship faster with TeamOrbit?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-emerald-100/80 max-w-xl mx-auto leading-relaxed">
              Join thousands of engineers, designers, and managers collaborating seamlessly on TeamOrbit. Create your account in 30 seconds.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sign-up"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-base transition-all shadow-xl hover:scale-105 active:scale-95"
              >
                <span>Get Started Free Today</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0b0c10]/80 hover:bg-[#0b0c10] text-white font-semibold text-base border border-emerald-500/30 transition-all"
              >
                <span>Sign in to Account</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[#272b3a] bg-[#08090d] py-12 px-4 sm:px-6 lg:px-8 relative z-10 text-xs text-[#64748b]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo-green.png"
              alt="TeamOrbit Logo"
              width={24}
              height={18}
              className="h-5 w-auto object-contain shrink-0"
            />
            <span className="font-bold text-white text-sm">TeamOrbit</span>
            <span className="text-gray-500">— Project Management, Simplified</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/login" className="hover:text-gray-300 transition-colors">
              Sign In
            </Link>
            <Link href="/sign-up" className="hover:text-gray-300 transition-colors">
              Sign Up
            </Link>
            <a href="#features" className="hover:text-gray-300 transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-gray-300 transition-colors">
              Pricing
            </a>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">
              Privacy
            </Link>
          </div>

          <div>
            &copy; {new Date().getFullYear()} TeamOrbit Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
