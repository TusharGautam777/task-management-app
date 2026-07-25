import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { PRIORITY_STYLES } from "../utils/helpers";
import { useTasks } from "../context/TaskContext";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toDateKey(date) {
  return date.toISOString().slice(0, 10);
}

export default function Calendar() {
  const { tasks } = useTasks();
  const { openAddModal, openEditModal } = useOutletContext();
  const [cursor, setCursor] = useState(() => new Date());

  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach((t) => {
      if (!t.dueDate) return;
      if (!map[t.dueDate]) map[t.dueDate] = [];
      map[t.dueDate].push(t);
    });
    return map;
  }, [tasks]);

  const monthLabel = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const days = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [cursor]);

  const changeMonth = (delta) => {
    setCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const todayKey = toDateKey(new Date());

  return (
    <PageTransition>
      <div className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-800 dark:text-white">Calendar</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">See what's due, day by day.</p>
          </div>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 self-start rounded-xl bg-gradient-to-b from-brand-500 to-brand-600 px-4 py-2 text-sm font-medium text-white shadow-glow"
          >
            <Plus className="h-4 w-4" /> Add task
          </button>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:p-6 dark:border-slate-800 dark:bg-slate-800/60">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-800 dark:text-white">{monthLabel}</h2>
            <div className="flex gap-1">
              <button
                onClick={() => changeMonth(-1)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => changeMonth(1)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400">
            {WEEKDAYS.map((d) => (
              <div key={d} className="py-2">{d}</div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={monthLabel}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-7 gap-1"
            >
              {days.map((date, i) => {
                if (!date) return <div key={`empty-${i}`} className="aspect-square" />;
                const key = toDateKey(date);
                const dayTasks = tasksByDate[key] ?? [];
                const isToday = key === todayKey;

                return (
                  <div
                    key={key}
                    className={`flex aspect-square flex-col rounded-lg p-1.5 text-left transition-colors sm:p-2 ${
                      isToday
                        ? "bg-brand-50 ring-1 ring-inset ring-brand-200 dark:bg-brand-500/10 dark:ring-brand-500/30"
                        : "hover:bg-slate-50 dark:hover:bg-slate-700/40"
                    }`}
                  >
                    <span className={`text-xs font-semibold ${isToday ? "text-brand-600 dark:text-brand-400" : "text-slate-500 dark:text-slate-400"}`}>
                      {date.getDate()}
                    </span>
                    <div className="mt-1 flex flex-1 flex-col gap-0.5 overflow-hidden">
                      {dayTasks.slice(0, 2).map((t) => (
                        <button
                          key={t.id}
                          onClick={() => openEditModal(t)}
                          title={t.title}
                          className={`truncate rounded px-1 py-0.5 text-left text-[10px] font-medium text-white ${PRIORITY_STYLES[t.priority].dot} bg-opacity-90`}
                        >
                          {t.title}
                        </button>
                      ))}
                      {dayTasks.length > 2 && (
                        <span className="text-[10px] font-medium text-slate-400">+{dayTasks.length - 2} more</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
