import { motion } from "framer-motion";

export default function ProgressBar({ value = 0, className = "", showLabel = false }) {
  const clamped = Math.min(100, Math.max(0, value));
  const tone =
    clamped === 100
      ? "from-emerald-400 to-emerald-500"
      : clamped >= 50
      ? "from-brand-400 to-brand-500"
      : "from-amber-400 to-amber-500";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${tone}`}
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {showLabel && (
        <span className="w-8 shrink-0 text-right text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
          {clamped}%
        </span>
      )}
    </div>
  );
}
