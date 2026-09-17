"use client";

import { useState } from "react";
import { Check, Sun, Moon, Monitor } from "lucide-react";

const ACCENT_COLORS = [
  { id: "forest", name: "Forest", color: "#10b981", border: "#059669" },
  { id: "indigo", name: "Indigo", color: "#6366f1", border: "#4f46e5" },
  { id: "black", name: "Black", color: "#1e293b", border: "#0f172a" },
  { id: "purple", name: "Purple", color: "#a855f7", border: "#9333ea" },
  { id: "blue", name: "Blue", color: "#3b82f6", border: "#2563eb" },
  { id: "pink", name: "Pink", color: "#ec4899", border: "#db2777" },
  { id: "violet", name: "Violet", color: "#8b5cf6", border: "#7c3aed" },
  { id: "orange", name: "Orange", color: "#f97316", border: "#ea580c" },
  { id: "teal", name: "Teal", color: "#14b8a6", border: "#0d9488" },
  { id: "bronze", name: "Bronze", color: "#d97706", border: "#b45309" },
  { id: "mint", name: "Mint", color: "#10b981", border: "#059669" },
];

const APPEARANCE_MODES = [
  { id: "light", name: "Light", desc: "Clean light interface", icon: Sun },
  { id: "dark", name: "Dark", desc: "Sleek dark interface", icon: Moon },
  {
    id: "system",
    name: "System",
    desc: "Sync with OS preferences",
    icon: Monitor,
  },
];

export default function ThemeSettingsPage() {
  const [selectedAccent, setSelectedAccent] = useState("forest");
  const [selectedAppearance, setSelectedAppearance] = useState("system");
  const [themeSaved, setThemeSaved] = useState(false);
  const [appearanceSaved, setAppearanceSaved] = useState(false);

  function handleSaveTheme() {
    setThemeSaved(true);
    setTimeout(() => setThemeSaved(false), 2500);
  }

  function handleSaveAppearance() {
    setAppearanceSaved(true);
    setTimeout(() => setAppearanceSaved(false), 2500);
  }

  return (
    <div className="space-y-6">
      {/* Page Title Header (Matching Image 2) */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#10b981]">
          PREFERENCES
        </span>
        <h1 className="text-2xl font-extrabold text-white mt-0.5">Theme</h1>
        <p className="text-xs text-[#94a3b8] mt-1">
          Choose the accent color for this workspace and how the app looks on
          your screen.
        </p>
      </div>

      {/* Card 1: WORKSPACE THEME (Matching Image 2) */}
      <div className="bg-[#141620] border border-[#242838] rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">
            WORKSPACE THEME
          </h2>
          <p className="text-xs text-[#94a3b8] mt-1">
            Set the accent color every member sees in this workspace. Changes
            apply instantly as a preview.
          </p>
        </div>

        {/* Color Swatches Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-2">
          {ACCENT_COLORS.map((item) => {
            const isSelected = selectedAccent === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setSelectedAccent(item.id)}
                className={`flex flex-col items-center justify-center p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? "bg-[#1b2230] border-[#10b981] ring-1 ring-[#10b981]"
                    : "bg-[#181b28] border-[#25293b] hover:bg-[#1e2334]"
                }`}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shadow-inner mb-2"
                  style={{ backgroundColor: item.color }}
                >
                  {isSelected && (
                    <Check size={14} className="text-white drop-shadow" />
                  )}
                </div>
                <span className="text-xs font-semibold text-white">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[#232736]">
          <span className="text-xs text-[#64748b]">
            {themeSaved ? "✓ Changes saved" : "All changes saved"}
          </span>
          <div className="flex items-center gap-3">
            <button className="text-xs text-[#94a3b8] hover:text-white px-3 py-1.5">
              CANCEL
            </button>
            <button
              onClick={handleSaveTheme}
              className="btn-clickup-green py-2 px-4 text-xs font-semibold uppercase tracking-wider"
            >
              SAVE CHANGES
            </button>
          </div>
        </div>
      </div>

      {/* Card 2: APPEARANCE (Matching Image 2) */}
      <div className="bg-[#141620] border border-[#242838] rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">
            APPEARANCE
          </h2>
          <p className="text-xs text-[#94a3b8] mt-1">
            Light, dark, or match your system &mdash; this is personal to your
            account and only affects what you see.
          </p>
        </div>

        {/* Appearance Mode Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {APPEARANCE_MODES.map(({ id, name, desc, icon: Icon }) => {
            const isSelected = selectedAppearance === id;

            return (
              <button
                key={id}
                onClick={() => setSelectedAppearance(id)}
                className={`relative flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-[#1b2230] border-[#10b981] ring-1 ring-[#10b981]"
                    : "bg-[#181b28] border-[#25293b] hover:bg-[#1e2334]"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#252b3d] flex items-center justify-center shrink-0 text-[#10b981]">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">{name}</h3>
                  <p className="text-[11px] text-[#94a3b8] mt-0.5">{desc}</p>
                </div>
                {isSelected && (
                  <Check
                    size={14}
                    className="absolute top-3 right-3 text-[#10b981]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[#232736]">
          <span className="text-xs text-[#64748b]">
            {appearanceSaved ? "✓ Changes saved" : "All changes saved"}
          </span>
          <div className="flex items-center gap-3">
            <button className="text-xs text-[#94a3b8] hover:text-white px-3 py-1.5">
              CANCEL
            </button>
            <button
              onClick={handleSaveAppearance}
              className="btn-clickup-green py-2 px-4 text-xs font-semibold uppercase tracking-wider"
            >
              SAVE CHANGES
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
