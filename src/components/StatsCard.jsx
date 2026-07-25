import { motion } from "framer-motion";
import { useCountUp } from "../hooks/useCountUp";

const TONES = {
  brand: {
    icon: "bg-brand-500/10 text-brand-600 dark:text-brand-400",
    ring: "hover:ring-brand-200/70 dark:hover:ring-brand-500/20",
    glow: "from-brand-400/20",
  },
  emerald: {
    icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    ring: "hover:ring-emerald-200/70 dark:hover:ring-emerald-500/20",
    glow: "from-emerald-400/20",
  },
  amber: {
    icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    ring: "hover:ring-amber-200/70 dark:hover:ring-amber-500/20",
    glow: "from-amber-400/20",
  },
  rose: {
    icon: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    ring: "hover:ring-rose-200/70 dark:hover:ring-rose-500/20",
    glow: "from-rose-400/20",
  },
};

export default function StatsCard({ label, value, icon: Icon, tone = "brand", suffix = "", delay = 0 }) {
  const animated = useCountUp(value);
  const t = TONES[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-soft ring-1 ring-transparent transition-all duration-300 hover:shadow-soft-lg ${t.ring} dark:border-slate-800 dark:bg-slate-800/60`}
    >
      <div className={`pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${t.glow} to-transparent blur-2xl transition-transform duration-500 group-hover:scale-125`} />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            {animated}
            <span className="text-lg">{suffix}</span>
          </p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${t.icon}`}>
          <Icon className="h-5 w-5" strokeWidth={2.2} />
        </div>
      </div>
    </motion.div>
  );
}
