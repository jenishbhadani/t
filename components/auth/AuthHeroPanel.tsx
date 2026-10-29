"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AuthHeroPanel() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="hidden lg:flex flex-1 flex-col items-center justify-center px-8 xl:px-12 py-6 relative overflow-hidden h-full max-h-screen"
      style={{ background: "linear-gradient(135deg, #e8f4ec 0%, #d4eadb 50%, #c4e0cd 100%)" }}
    >
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #4a7c59, transparent)" }}
        />
        <div
          className="absolute -bottom-32 -left-16 w-72 h-72 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #2d5a3d, transparent)" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-[420px]">
        {/* Eyebrow label */}
        <p
          className="text-[11px] font-bold uppercase tracking-[2.5px] mb-2"
          style={{ color: "#4a7c59" }}
        >
          Project Management, Simplified
        </p>

        {/* Headline */}
        <h2
          className="text-2xl xl:text-3xl font-extrabold leading-tight mb-3"
          style={{ color: "#1a2b1d" }}
        >
          Everything your team
          <br />
          needs to ship
        </h2>

        {/* Hero Illustration */}
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative flex justify-center my-2"
        >
          <Image
            src="/hero-illustration.jpg"
            alt="Team collaborating with project management tools"
            width={400}
            height={260}
            className="max-h-[180px] xl:max-h-[220px] w-auto h-auto rounded-xl shadow-sm object-contain"
            priority
          />
        </motion.div>

        {/* Tagline */}
        <p className="mt-3 text-xs xl:text-sm leading-relaxed" style={{ color: "#3a6347" }}>
          Plan sprints, track tasks, and keep every project moving — all in one workspace.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3.5">
          {["Kanban Boards", "Task Lists", "Team Chat", "Time Tracking", "Sprints"].map((feat) => (
            <span
              key={feat}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
              style={{
                background: "rgba(255,255,255,0.65)",
                borderColor: "rgba(74,124,89,0.25)",
                color: "#2d5a3d",
                backdropFilter: "blur(6px)",
              }}
            >
              {feat}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
