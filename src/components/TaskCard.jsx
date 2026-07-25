import { motion } from "framer-motion";
import { Calendar, Pencil, Trash2, Check, Star, Circle, CircleDot, CheckCircle2 } from "lucide-react";
import ProgressBar from "./ProgressBar";
import { PRIORITY_STYLES, categoryStyle, formatDueDate, isOverdue, statusLabel } from "../utils/helpers";

const STATUS_ICONS = {
  todo: Circle,
  "in-progress": CircleDot,
  completed: CheckCircle2,
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.2, ease: "easeIn" } },
};

export default function TaskCard({ task, onEdit, onDelete, onToggleComplete, onToggleImportant }) {
  const isDone = task.status === "completed";
  const overdue = isOverdue(task.dueDate, task.status);
  const priority = PRIORITY_STYLES[task.priority] ?? PRIORITY_STYLES.medium;
  const StatusIcon = STATUS_ICONS[task.status] ?? Circle;

  return (
    <motion.li
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ y: -3 }}
      className={`group relative list-none overflow-hidden rounded-2xl border bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-soft-lg dark:bg-slate-800/60 ${
        isDone ? "border-slate-100 dark:border-slate-800" : "border-slate-100 dark:border-slate-800"
      }`}
    >
      {/* Priority accent edge */}
      <span className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${priority.bar}`} />

      <div className="flex items-start justify-between gap-3 pl-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3
              className={`truncate font-display text-[15px] font-semibold text-slate-800 dark:text-slate-100 ${
                isDone ? "text-slate-400 line-through decoration-slate-300 dark:text-slate-500" : ""
              }`}
            >
              {task.title}
            </h3>
          </div>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{task.description}</p>
          )}
        </div>

        <button
          onClick={() => onToggleImportant(task.id)}
          aria-label={task.important ? "Unmark important" : "Mark important"}
          className="shrink-0 rounded-lg p-1 text-slate-300 transition-colors hover:text-amber-400 dark:text-slate-600"
        >
          <Star className={`h-[18px] w-[18px] transition-all ${task.important ? "fill-amber-400 text-amber-400" : ""}`} />
        </button>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-1.5 pl-2">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${priority.badge}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${priority.dot}`} />
          {priority.label}
        </span>
        {task.category && (
          <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${categoryStyle(task.category)}`}>
            {task.category}
          </span>
        )}
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            overdue
              ? "bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-100"
              : "bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-100 dark:bg-slate-700/50 dark:text-slate-400"
          }`}
        >
          <Calendar className="h-3 w-3" />
          {formatDueDate(task.dueDate)}
        </span>
      </div>

      <div className="mt-4 pl-2">
        <ProgressBar value={task.progress} showLabel />
      </div>

      <div className="mt-4 flex items-center justify-between pl-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
          <StatusIcon className={`h-3.5 w-3.5 ${isDone ? "text-emerald-500" : ""}`} />
          {statusLabel(task.status)}
        </span>

        <div className="flex items-center gap-1.5 opacity-80 transition-opacity group-hover:opacity-100">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleComplete(task.id)}
            aria-label={isDone ? "Mark as not complete" : "Mark as complete"}
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
              isDone
                ? "bg-emerald-500 text-white"
                : "bg-slate-50 text-slate-400 hover:bg-emerald-50 hover:text-emerald-500 dark:bg-slate-700 dark:text-slate-400"
            }`}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 text-slate-400 transition-colors hover:bg-brand-50 hover:text-brand-600 dark:bg-slate-700 dark:text-slate-400"
          >
            <Pencil className="h-3.5 w-3.5" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-500 dark:bg-slate-700 dark:text-slate-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </motion.li>
  );
}
