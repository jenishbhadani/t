"use client";

import { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { getPriority } from "@/lib/priority";
import type { TaskItem } from "./TaskDetailModal";

interface CalendarViewProps {
  tasks: TaskItem[];
  onSelectTask: (task: TaskItem) => void;
}

export function CalendarView({ tasks, onSelectTask }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return (
    <div className="w-full flex flex-col h-[calc(100vh-180px)] select-none">
      {/* Calendar Header Controls */}
      <div className="flex items-center justify-between py-3 px-1">
        <div className="flex items-center gap-2">
          <CalendarIcon size={18} style={{ color: "var(--color-primary)" }} />
          <h2 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
            {format(currentMonth, "MMMM yyyy")}
          </h2>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="px-2.5 py-1 text-xs rounded-lg transition-colors border"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border-color)",
              backgroundColor: "var(--bg-card)",
            }}
          >
            Today
          </button>
          <button
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-1 rounded-lg transition-colors border"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border-color)",
              backgroundColor: "var(--bg-card)",
            }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-1 rounded-lg transition-colors border"
            style={{
              color: "var(--text-secondary)",
              borderColor: "var(--border-color)",
              backgroundColor: "var(--bg-card)",
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div 
        className="grid grid-cols-7 text-center border-b py-2 text-[11px] font-semibold uppercase tracking-wider rounded-t-xl"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-color)",
          color: "var(--text-muted)",
        }}
      >
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Days Grid */}
      <div 
        className="grid grid-cols-7 flex-1 border-l border-t"
        style={{
          borderColor: "var(--border-color)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        {days.map((day) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isToday = isSameDay(day, new Date());
          const dayTasks = tasks.filter((t) => t.dueDate && isSameDay(new Date(t.dueDate), day));

          return (
            <div
              key={day.toISOString()}
              className="min-h-[90px] border-r border-b p-1.5 flex flex-col transition-colors"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: isCurrentMonth ? "var(--bg-card)" : "var(--bg-app)",
                opacity: isCurrentMonth ? 1 : 0.5,
              }}
            >
              {/* Day Number */}
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isToday ? "var(--color-primary)" : "transparent",
                    color: isToday ? "#ffffff" : isCurrentMonth ? "var(--text-primary)" : "var(--text-muted)",
                  }}
                >
                  {format(day, "d")}
                </span>
                {dayTasks.length > 0 && (
                  <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                    {dayTasks.length} {dayTasks.length === 1 ? "task" : "tasks"}
                  </span>
                )}
              </div>

              {/* Task Chips */}
              <div className="flex-1 space-y-1 overflow-y-auto max-h-24">
                {dayTasks.map((task) => {
                  const prio = getPriority(task.priority);
                  return (
                    <div
                      key={task._id}
                      onClick={() => onSelectTask(task)}
                      className="p-1 rounded-md text-[11px] truncate cursor-pointer font-medium hover:opacity-80 transition-all border flex items-center gap-1"
                      style={{
                        backgroundColor: `${prio.color}15`,
                        borderColor: `${prio.color}35`,
                        color: prio.color,
                      }}
                    >
                      <span className="shrink-0">{prio.icon}</span>
                      <span className="truncate" style={{ color: "var(--text-primary)" }}>{task.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
