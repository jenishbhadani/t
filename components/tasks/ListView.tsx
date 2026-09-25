"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Plus,
  CheckCircle2,
  Calendar,
  Tag,
  Hash,
  User,
  Flag,
  Check,
  Minus,
} from "lucide-react";
import { getPriority } from "@/lib/priority";
import { format } from "date-fns";
import type { TaskItem } from "./TaskDetailModal";
import { TaskSelectionActionBar } from "./TaskSelectionActionBar";
import {
  bulkUpdateTasksAction,
  bulkDeleteTasksAction,
  bulkDuplicateTasksAction,
} from "@/actions/task";

interface ListViewProps {
  tasks: TaskItem[];
  workspaceId?: string;
  spaceId?: string;
  onSelectTask: (task: TaskItem) => void;
  onCreateTask: (status: string, title: string) => Promise<void>;
  onToggleComplete: (taskId: string, currentStatus: string) => Promise<void>;
  onBulkUpdate?: (taskIds: string[], updates: Record<string, unknown>) => Promise<void>;
  onBulkDelete?: (taskIds: string[]) => Promise<void>;
  onBulkDuplicate?: (taskIds: string[]) => Promise<void>;
  members?: Array<{ id: string; name: string; email?: string }>;
}

const STATUS_GROUPS = [
  { id: "todo", name: "TO DO", color: "#94a3b8" },
  { id: "in_progress", name: "IN PROGRESS", color: "#3b82f6" },
  { id: "review", name: "REVIEW", color: "#f59e0b" },
  { id: "done", name: "DONE", color: "#10b981" },
];

export function ListView({
  tasks,
  workspaceId,
  spaceId,
  onSelectTask,
  onCreateTask,
  onToggleComplete,
  onBulkUpdate,
  onBulkDelete,
  onBulkDuplicate,
  members = [],
}: ListViewProps) {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [newTitle, setNewTitle] = useState<Record<string, string>>({});
  const [addingForStatus, setAddingForStatus] = useState<string | null>(null);
  const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([]);

  const toggleGroup = (statusId: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [statusId]: !prev[statusId] }));
  };

  const handleQuickAdd = async (statusId: string) => {
    const title = newTitle[statusId]?.trim();
    if (!title) return;
    await onCreateTask(statusId, title);
    setNewTitle((prev) => ({ ...prev, [statusId]: "" }));
    setAddingForStatus(null);
  };

  // Selection handlers
  const handleToggleSelectTask = (taskId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const allTaskIds = tasks.map((t) => t._id);
  const isAllSelected = allTaskIds.length > 0 && selectedTaskIds.length === allTaskIds.length;
  const isPartiallySelected = selectedTaskIds.length > 0 && !isAllSelected;

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedTaskIds([]);
    } else {
      setSelectedTaskIds(allTaskIds);
    }
  };

  const handleClearSelection = () => {
    setSelectedTaskIds([]);
  };

  // Bulk Actions
  const handleBulkStatus = async (statusId: string) => {
    if (selectedTaskIds.length === 0) return;
    if (onBulkUpdate) {
      await onBulkUpdate(selectedTaskIds, { statusId });
    } else {
      await bulkUpdateTasksAction(selectedTaskIds, { statusId });
    }
    setSelectedTaskIds([]);
  };

  const handleBulkAssignee = async (assigneeName: string) => {
    if (selectedTaskIds.length === 0) return;
    if (onBulkUpdate) {
      await onBulkUpdate(selectedTaskIds, { assigneeName });
    } else {
      await bulkUpdateTasksAction(selectedTaskIds, { assigneeName });
    }
    setSelectedTaskIds([]);
  };

  const handleBulkDueDate = async (dueDate: string) => {
    if (selectedTaskIds.length === 0) return;
    if (onBulkUpdate) {
      await onBulkUpdate(selectedTaskIds, { dueDate });
    } else {
      await bulkUpdateTasksAction(selectedTaskIds, { dueDate });
    }
    setSelectedTaskIds([]);
  };

  const handleBulkAddTag = async (tag: string) => {
    if (selectedTaskIds.length === 0) return;
    for (const id of selectedTaskIds) {
      const task = tasks.find((t) => t._id === id);
      const existingTags = task?.tags || [];
      if (!existingTags.includes(tag)) {
        if (onBulkUpdate) {
          await onBulkUpdate([id], { tags: [...existingTags, tag] });
        } else {
          await bulkUpdateTasksAction([id], { tags: [...existingTags, tag] });
        }
      }
    }
    setSelectedTaskIds([]);
  };

  const handleBulkDelete = async () => {
    if (selectedTaskIds.length === 0) return;
    if (onBulkDelete) {
      await onBulkDelete(selectedTaskIds);
    } else {
      await bulkDeleteTasksAction(selectedTaskIds);
    }
    setSelectedTaskIds([]);
  };

  const handleBulkDuplicate = async () => {
    if (selectedTaskIds.length === 0) return;
    if (onBulkDuplicate) {
      await onBulkDuplicate(selectedTaskIds);
    } else if (workspaceId && spaceId) {
      await bulkDuplicateTasksAction(workspaceId, spaceId, selectedTaskIds);
    }
    setSelectedTaskIds([]);
  };

  const handleCopy = () => {
    const selectedTasks = tasks.filter((t) => selectedTaskIds.includes(t._id));
    const text = selectedTasks.map((t) => `${t.title}`).join("\n");
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="w-full space-y-4 select-none pb-24 relative">
      {/* Table Header */}
      <div
        className="grid grid-cols-12 gap-3 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider items-center"
        style={{
          borderBottom: "1px solid var(--border-color)",
          color: "var(--text-muted)",
        }}
      >
        <div className="col-span-5 flex items-center gap-2.5">
          {/* Master Checkbox */}
          <button
            type="button"
            onClick={handleToggleSelectAll}
            className={`w-4 h-4 rounded flex items-center justify-center transition-all cursor-pointer border ${
              isAllSelected || isPartiallySelected
                ? "bg-purple-600 border-purple-600 text-white"
                : "hover:border-purple-500"
            }`}
            style={{
              borderColor:
                isAllSelected || isPartiallySelected ? "#7c3aed" : "var(--border-color)",
              backgroundColor:
                isAllSelected || isPartiallySelected ? "#7c3aed" : "transparent",
            }}
          >
            {isAllSelected && <Check size={12} strokeWidth={3} />}
            {isPartiallySelected && <Minus size={12} strokeWidth={3} />}
          </button>
          <span>Name</span>
        </div>
        <div className="col-span-2">Assignee</div>
        <div className="col-span-2">Due date</div>
        <div className="col-span-2">Priority</div>
        <div className="col-span-1 text-right">+ Add</div>
      </div>

      {STATUS_GROUPS.map((group) => {
        const groupTasks = tasks.filter(
          (t) => (t.statusId || t.status?.toLowerCase().replace(/\s+/g, "_")) === group.id
        );
        const isCollapsed = Boolean(collapsedGroups[group.id]);

        return (
          <div
            key={group.id}
            className="rounded-xl overflow-hidden shadow-xs transition-colors"
            style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-color)",
            }}
          >
            {/* Group Header */}
            <div
              onClick={() => toggleGroup(group.id)}
              className="flex items-center justify-between px-3.5 py-2.5 cursor-pointer transition-colors"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderBottom: "1px solid var(--border-color)",
              }}
            >
              <div className="flex items-center gap-2">
                <button
                  className="transition-colors cursor-pointer"
                  style={{ color: "var(--text-muted)" }}
                >
                  {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                </button>

                {/* Status Pill matching ClickUp style */}
                <div
                  className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-wide"
                  style={{
                    backgroundColor: `${group.color}15`,
                    borderColor: `${group.color}40`,
                    color: group.color,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: group.color }}
                  />
                  <span>{group.name}</span>
                </div>

                <span
                  className="text-[11px] px-1.5 py-0.5 rounded-full font-semibold"
                  style={{
                    backgroundColor: "var(--bg-surface-hover)",
                    color: "var(--text-muted)",
                  }}
                >
                  {groupTasks.length}
                </span>
              </div>
            </div>

            {/* Group Task Rows */}
            {!isCollapsed && (
              <div className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                {groupTasks.map((task) => {
                  const prio = getPriority(task.priority);
                  const isDone = group.id === "done";
                  const isSelected = selectedTaskIds.includes(task._id);

                  return (
                    <div
                      key={task._id}
                      className={`grid grid-cols-12 gap-3 px-4 py-2.5 items-center transition-colors group cursor-pointer ${
                        isSelected
                          ? "bg-purple-500/10 hover:bg-purple-500/15"
                          : "hover:bg-[var(--bg-surface-hover)]"
                      }`}
                      onClick={() => onSelectTask(task)}
                    >
                      {/* Name + checkbox */}
                      <div className="col-span-5 flex items-center gap-2.5 overflow-hidden">
                        {/* Task Select Checkbox */}
                        <button
                          type="button"
                          onClick={(e) => handleToggleSelectTask(task._id, e)}
                          className={`w-4 h-4 rounded flex items-center justify-center transition-all shrink-0 cursor-pointer border ${
                            isSelected
                              ? "bg-purple-600 border-purple-600 text-white shadow-xs"
                              : "border-[var(--border-color)] group-hover:border-purple-400 bg-transparent"
                          }`}
                        >
                          {isSelected && <Check size={12} strokeWidth={3} />}
                        </button>

                        {/* Status / Done Indicator circle */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleComplete(task._id, group.id);
                          }}
                          className="text-gray-400 hover:text-emerald-500 transition-colors shrink-0"
                          title={isDone ? "Mark incomplete" : "Mark done"}
                        >
                          {isDone ? (
                            <CheckCircle2 size={15} className="text-emerald-500" />
                          ) : (
                            <div className="w-3.5 h-3.5 rounded-full border border-dashed border-gray-400 hover:border-emerald-500" />
                          )}
                        </button>

                        <span
                          className={`text-xs truncate font-medium ${
                            isDone ? "line-through opacity-60" : ""
                          }`}
                          style={{ color: "var(--text-primary)" }}
                        >
                          {task.title}
                        </span>
                      </div>

                      {/* Assignee */}
                      <div
                        className="col-span-2 flex items-center gap-1.5 overflow-hidden text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-medium border"
                          style={{
                            backgroundColor: "var(--bg-surface-hover)",
                            borderColor: "var(--border-color)",
                            color: "var(--text-primary)",
                          }}
                        >
                          {task.assigneeName ? (
                            task.assigneeName.charAt(0).toUpperCase()
                          ) : (
                            <User size={11} className="text-gray-400" />
                          )}
                        </div>
                        <span className="truncate text-[11px]">
                          {task.assigneeName || "—"}
                        </span>
                      </div>

                      {/* Due Date */}
                      <div
                        className="col-span-2 flex items-center gap-1.5 text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {task.dueDate ? (
                          <>
                            <Calendar
                              size={12}
                              className="shrink-0"
                              style={{ color: "var(--text-muted)" }}
                            />
                            <span className="text-[11px]">
                              {format(new Date(task.dueDate), "MMM d")}
                            </span>
                          </>
                        ) : (
                          <div className="flex items-center gap-1 text-[11px] text-gray-400 opacity-60 group-hover:opacity-100">
                            <Calendar size={12} />
                            <span>—</span>
                          </div>
                        )}
                      </div>

                      {/* Priority */}
                      <div className="col-span-2 flex items-center">
                        {task.priority && task.priority !== "none" ? (
                          <span
                            className="text-[10px] px-2 py-0.5 rounded-md border flex items-center gap-1 font-semibold"
                            style={{
                              backgroundColor: `${prio.color}15`,
                              borderColor: `${prio.color}35`,
                              color: prio.color,
                            }}
                          >
                            <span>{prio.icon}</span>
                            <span>{prio.name}</span>
                          </span>
                        ) : (
                          <span className="text-gray-400 opacity-50 group-hover:opacity-100 flex items-center gap-1 text-[11px]">
                            <Flag size={12} />
                            <span>—</span>
                          </span>
                        )}
                      </div>

                      {/* Story Points / Add */}
                      <div className="col-span-1 text-right text-xs font-mono text-gray-400">
                        {task.storyPoints ?? "—"}
                      </div>
                    </div>
                  );
                })}

                {/* Inline Quick Add Task */}
                <div
                  className="px-4 py-2.5 transition-colors"
                  style={{ backgroundColor: "var(--bg-surface)" }}
                >
                  {addingForStatus === group.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        autoFocus
                        placeholder="Task title..."
                        value={newTitle[group.id] || ""}
                        onChange={(e) =>
                          setNewTitle((prev) => ({ ...prev, [group.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleQuickAdd(group.id);
                          if (e.key === "Escape") setAddingForStatus(null);
                        }}
                        className="flex-1 px-3 py-1.5 rounded-lg text-xs outline-none border transition-all"
                        style={{
                          backgroundColor: "var(--bg-card)",
                          borderColor: "var(--border-color)",
                          color: "var(--text-primary)",
                        }}
                      />
                      <button
                        onClick={() => handleQuickAdd(group.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setAddingForStatus(null)}
                        className="px-2.5 py-1.5 text-xs hover:text-white rounded-lg transition-colors"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setAddingForStatus(group.id)}
                      className="flex items-center gap-1.5 text-xs font-medium hover:text-emerald-500 transition-colors py-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Plus size={14} />
                      <span>Add Task</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Floating Multi-Task Action Bar */}
      <TaskSelectionActionBar
        selectedCount={selectedTaskIds.length}
        onClearSelection={handleClearSelection}
        onUpdateStatus={handleBulkStatus}
        onUpdateAssignee={handleBulkAssignee}
        onUpdateDueDate={handleBulkDueDate}
        onAddTag={handleBulkAddTag}
        onDelete={handleBulkDelete}
        onDuplicate={handleBulkDuplicate}
        onCopy={handleCopy}
        members={members}
      />
    </div>
  );
}

