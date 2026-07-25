import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { ListTodo, CheckCircle2, Clock, AlertCircle, ArrowRight } from "lucide-react";
import StatsCard from "../components/StatsCard";
import TaskList from "../components/TaskList";
import PageTransition from "../components/PageTransition";
import { useTasks } from "../context/TaskContext";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const { tasks, stats, toggleComplete, toggleImportant } = useTasks();
  const { openAddModal, openEditModal, requestDelete } = useOutletContext();

  const upcoming = useMemo(() => {
    return [...tasks]
      .filter((t) => t.status !== "completed")
      .sort((a, b) => new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31"))
      .slice(0, 6);
  }, [tasks]);

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Greeting hero */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-soft sm:p-8 dark:border-slate-800 dark:bg-slate-800/60"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-brand-300/30 to-fuchsia-200/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-gradient-to-tr from-sky-200/25 to-transparent blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-brand-600 dark:text-brand-400">{getGreeting()}, Tushar</p>
              <h1 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl dark:text-white">
                You have {stats.pending} {stats.pending === 1 ? "task" : "tasks"} on your plate today
              </h1>
              <p className="mt-2 max-w-lg text-sm text-slate-500 dark:text-slate-400">
                Focus on the high-priority items first — they're highlighted below to keep you on track.
              </p>
            </div>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={openAddModal}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-gradient-to-b from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-glow transition-all hover:brightness-105 sm:self-auto"
            >
              New task <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatsCard label="Total Tasks" value={stats.total} icon={ListTodo} tone="brand" delay={0} />
          <StatsCard label="Completed" value={stats.completed} icon={CheckCircle2} tone="emerald" delay={0.05} />
          <StatsCard label="Pending" value={stats.pending} icon={Clock} tone="amber" delay={0.1} />
          <StatsCard label="High Priority" value={stats.highPriority} icon={AlertCircle} tone="rose" delay={0.15} />
        </section>

        {/* Upcoming tasks */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-800 dark:text-white">Up next</h2>
            <span className="text-xs font-medium text-slate-400">{upcoming.length} shown</span>
          </div>
          <TaskList
            tasks={upcoming}
            onEdit={openEditModal}
            onDelete={requestDelete}
            onToggleComplete={toggleComplete}
            onToggleImportant={toggleImportant}
            onAddTask={openAddModal}
            emptyTitle="You're all caught up"
            emptyMessage="Nothing on the horizon — enjoy the breathing room, or plan ahead."
          />
        </section>
      </div>
    </PageTransition>
  );
}
