"use client";

import useSWR from "swr";
import { motion } from "framer-motion";
import { KanbanBoard } from "@/components/tasks/KanbanBoard";
import { List, LayoutGrid, Calendar, Settings2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const DEFAULT_STATUSES = [
  { id: "todo", name: "To Do", color: "#6b7280" },
  { id: "in-progress", name: "In Progress", color: "#3b82f6" },
  { id: "review", name: "Review", color: "#f59e0b" },
  { id: "done", name: "Done", color: "#10b981" },
];

export default function BoardPage() {
  const params = useParams();
  const projectId = params.projectId as string;

  const { data: tasks = [], mutate } = useSWR(
    projectId ? `/api/tasks?projectId=${projectId}` : null,
    fetcher
  );

  const { data: project } = useSWR(
    projectId ? `/api/projects/${projectId}` : null,
    fetcher
  );

  const statuses = project?.statuses || DEFAULT_STATUSES;

  async function handleTaskUpdate(taskId: string, updates: Record<string, unknown>) {
    await fetch("/api/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: taskId, ...updates }),
    });
    mutate();
  }

  async function handleTaskCreate(title: string, status: string) {
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, projectId, status }),
    });
    mutate();
  }

  return (
    <div className="h-full flex flex-col">
      {/* View Switcher */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
          <Link href={`/projects/${projectId}/list`}>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">
              <List size={15} />
              List
            </button>
          </Link>
          <button
            id="board-view-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ background: "linear-gradient(135deg, #4a7c59, #2d5a3d)" }}
          >
            <LayoutGrid size={15} />
            Board
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">
            <Calendar size={15} />
            Calendar
          </button>
        </div>

        <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors">
          <Settings2 size={14} />
          Customize
        </button>
      </div>

      {/* Board */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-1 overflow-hidden"
      >
        <KanbanBoard
          tasks={tasks}
          statuses={statuses}
          projectId={projectId}
          onTaskUpdate={handleTaskUpdate}
          onTaskCreate={handleTaskCreate}
        />
      </motion.div>
    </div>
  );
}
