"use client";

import { Search, Bell, Plus } from "lucide-react";
import { useState } from "react";

export function AppHeader() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header
      className="flex items-center justify-between h-14 px-6 border-b bg-white shrink-0"
      style={{ borderColor: "var(--color-border)" }}
    >
      {/* Search */}
      <div className="flex items-center gap-2">
        {searchOpen ? (
          <input
            id="global-search-input"
            type="text"
            autoFocus
            placeholder="Search tasks, projects…"
            onBlur={() => setSearchOpen(false)}
            className="w-64 text-sm outline-none border rounded-lg px-3 py-1.5 text-gray-700 placeholder-gray-400"
            style={{ borderColor: "var(--color-border)" }}
          />
        ) : (
          <button
            id="global-search-btn"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-50"
          >
            <Search size={16} />
            <span>Search…</span>
            <kbd className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          id="new-task-header-btn"
          className="btn-brand flex items-center gap-1.5 px-3 py-1.5 text-xs"
        >
          <Plus size={14} />
          New Task
        </button>

        <button
          id="notifications-btn"
          className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <Bell size={17} className="text-gray-500" />
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "#4a7c59" }}
          />
        </button>
      </div>
    </header>
  );
}
