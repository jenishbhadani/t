"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MoreHorizontal, Calendar, User } from "lucide-react";

interface Task {
  _id: string;
  title: string;
  status: string;
  priority: string;
  dueDate?: string;
  assigneeId?: string;
}

interface Status {
  id: string;
  name: string;
  color: string;
}

interface KanbanBoardProps {
  tasks: Task[];
  statuses: Status[];
  projectId: string;
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onTaskCreate: (title: string, status: string) => Promise<void>;
}

function TaskCard({ task, isDragging = false }: { task: Task; isDragging?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging: isSortableDragging } =
    useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.4 : 1,
  };

  const priorityColor: Record<string, string> = {
    urgent: "#ef4444",
    high: "#f97316",
    medium: "#eab308",
    low: "#9ca3af",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`task-card select-none ${isDragging ? "rotate-1 scale-105 shadow-lg" : ""}`}
    >
      {/* Priority indicator */}
      <div
        className="w-full h-0.5 rounded-full mb-3"
        style={{ backgroundColor: priorityColor[task.priority] || "#9ca3af" }}
      />

      <p className="text-sm font-medium text-gray-800 leading-snug mb-3 line-clamp-2">{task.title}</p>

      <div className="flex items-center justify-between">
        <span
          className="status-badge text-[10px]"
          style={{
            backgroundColor: `${priorityColor[task.priority]}18` || "#f3f4f6",
            color: priorityColor[task.priority] || "#6b7280",
          }}
        >
          {task.priority}
        </span>

        <div className="flex items-center gap-2">
          {task.dueDate && (
            <div className="flex items-center gap-1 text-[11px] text-gray-400">
              <Calendar size={11} />
              {new Date(task.dueDate).toLocaleDateString("en", { month: "short", day: "numeric" })}
            </div>
          )}
          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
            <User size={11} className="text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({
  status,
  tasks,
  onAddTask,
}: {
  status: Status;
  tasks: Task[];
  onAddTask: (title: string, statusId: string) => void;
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  function handleAddKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && newTitle.trim()) {
      onAddTask(newTitle.trim(), status.id);
      setNewTitle("");
      setIsAdding(false);
    }
    if (e.key === "Escape") {
      setIsAdding(false);
      setNewTitle("");
    }
  }

  return (
    <div className="kanban-column">
      {/* Column header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: status.color }} />
          <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">{status.name}</span>
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
            style={{ backgroundColor: `${status.color}18`, color: status.color }}
          >
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsAdding(true)}
            id={`add-task-${status.id}`}
            className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <Plus size={13} className="text-gray-500" />
          </button>
          <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
            <MoreHorizontal size={13} className="text-gray-500" />
          </button>
        </div>
      </div>

      {/* Tasks */}
      <SortableContext items={tasks.map((t) => t._id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2 min-h-[40px]">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <TaskCard task={task} />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Add task inline */}
          <AnimatePresence>
            {isAdding && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <textarea
                  autoFocus
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  onKeyDown={handleAddKeyDown}
                  onBlur={() => { setIsAdding(false); setNewTitle(""); }}
                  placeholder="Task name… (press Enter)"
                  rows={2}
                  className="w-full text-sm rounded-xl border p-2.5 resize-none outline-none"
                  style={{
                    borderColor: "#4a7c59",
                    boxShadow: "0 0 0 2px rgba(74,124,89,0.15)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SortableContext>

      {/* Add task button */}
      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-1.5 w-full mt-2 px-2 py-1.5 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <Plus size={13} />
          Add task
        </button>
      )}
    </div>
  );
}

export function KanbanBoard({ tasks, statuses, projectId, onTaskUpdate, onTaskCreate }: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [localTasks, setLocalTasks] = useState(tasks);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const getTasksByStatus = (statusId: string) =>
    localTasks.filter((t) => t.status === statusId);

  function handleDragStart(event: DragStartEvent) {
    const task = localTasks.find((t) => t._id === event.active.id);
    setActiveTask(task || null);
  }

  function handleDragOver(event: DragOverEvent) {
    const { over } = event;
    if (!over) return;

    const overId = over.id as string;
    const statusId = statuses.find((s) => s.id === overId)?.id;

    if (statusId && activeTask && activeTask.status !== statusId) {
      setLocalTasks((prev) =>
        prev.map((t) => (t._id === activeTask._id ? { ...t, status: statusId } : t))
      );
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const task = localTasks.find((t) => t._id === active.id);
    if (task) {
      await onTaskUpdate(task._id, { status: task.status });
    }
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 h-full">
        {statuses.map((status) => (
          <KanbanColumn
            key={status.id}
            status={status}
            tasks={getTasksByStatus(status.id)}
            onAddTask={onTaskCreate}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
      </DragOverlay>
    </DndContext>
  );
}
