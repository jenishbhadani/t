"use client";

import { Search, Bell, Plus } from "lucide-react";
import { useState } from "react";

export function AppHeader() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="flex items-center justify-between h-13 px-6 border-b border-[#1e2230] bg-[#12141d] shrink-0 text-[#e2e8f0]">
      {/* Search Bar */}
      <div className="flex items-center gap-2">
        {searchOpen ? (
          <input
            id="global-search-input"
            type="text"
            autoFocus
            placeholder="Search tasks, projects..."
            onBlur={() => setSearchOpen(false)}
            className="w-64 text-xs outline-none border border-[#2e3448] rounded-xl px-3 py-1.5 bg-[#1a1d2b] text-white placeholder-[#64748b]"
          />
        ) : (
          <button
            id="global-search-btn"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-xs text-[#94a3b8] hover:text-white transition-colors px-3 py-1.5 rounded-xl bg-[#181b28] border border-[#242838]"
          >
            <Search size={14} />
            <span>Search...</span>
            <kbd className="text-[10px] bg-[#222738] text-[#94a3b8] px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2.5">
        <button
          id="new-task-header-btn"
          className="btn-clickup-green py-1.5 px-3.5 text-xs"
        >
          <Plus size={14} />
          New Task
        </button>

        <button
          id="notifications-btn"
          className="relative w-8 h-8 rounded-xl flex items-center justify-center hover:bg-[#1f2334] text-[#94a3b8] hover:text-white transition-colors border border-[#222636]"
        >
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#10b981]" />
        </button>
      </div>
    </header>
  );
}
