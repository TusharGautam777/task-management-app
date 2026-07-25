import { motion } from "framer-motion";
import { Sparkles, Plus } from "lucide-react";
import Button from "./Button";

export default function EmptyState({
  title = "No tasks yet",
  message = "Create your first task to start planning your day.",
  actionLabel = "Add task",
  onAction,
  variant = "default", // "default" | "search"
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-800/30"
    >
      <div className="relative mb-5">
        <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-brand-100/60 blur-2xl dark:bg-brand-900/30" />
        <svg width="120" height="96" viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="16" width="70" height="64" rx="10" className="fill-white dark:fill-slate-800" stroke="#E2E4FF" strokeWidth="2" />
          <rect x="30" y="30" width="46" height="6" rx="3" fill="#E0E3FF" />
          <rect x="30" y="42" width="34" height="6" rx="3" fill="#EEF0FF" />
          <rect x="30" y="54" width="40" height="6" rx="3" fill="#EEF0FF" />
          <circle cx="88" cy="58" r="22" fill="#6366F1" fillOpacity="0.12" />
          <circle cx="88" cy="58" r="14" fill="#6366F1" />
          {variant === "search" ? (
            <path d="M84 58h5m-2.5-2.5v5" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          ) : (
            <path d="M82 58l4 4 8-8" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      </div>

      <h3 className="font-display text-base font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-slate-400">{message}</p>

      {onAction && (
        <motion.div whileHover={{ y: -2 }} className="mt-5">
          <Button variant="primary" icon={variant === "search" ? Sparkles : Plus} onClick={onAction}>
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
