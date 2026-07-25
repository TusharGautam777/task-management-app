import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ListTodo,
  CheckCircle2,
  Star,
  CalendarDays,
  Settings,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/tasks", label: "My Tasks", icon: ListTodo },
  { to: "/completed", label: "Completed", icon: CheckCircle2 },
  { to: "/important", label: "Important", icon: Star },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/settings", label: "Settings", icon: Settings },
];

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow">
          <CheckCircle2 className="h-5 w-5 text-white" strokeWidth={2.5} />
        </div>
        <span className="font-display text-lg font-bold tracking-tight text-slate-800 dark:text-white">
          TaskFlow
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "text-brand-700 dark:text-brand-300"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Background slide-in effect */}
                <span
                  className={`absolute inset-0 -z-10 rounded-xl transition-all duration-300 ease-out ${
                    isActive
                      ? "bg-brand-50 dark:bg-brand-500/10"
                      : "scale-95 bg-slate-100 opacity-0 group-hover:scale-100 group-hover:opacity-100 dark:bg-slate-800"
                  }`}
                />
                {/* Active indicator bar */}
                {isActive && (
                  <motion.span
                    layoutId="active-indicator"
                    className="absolute left-0 h-5 w-1 rounded-full bg-brand-500"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-transform duration-200 ${
                    isActive ? "scale-105" : "group-hover:scale-110 group-hover:-translate-y-px"
                  }`}
                  strokeWidth={isActive ? 2.4 : 2}
                />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User profile */}
      <div className="mx-3 mb-4 mt-4 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
        <img
          src="data:image/jpeg;base64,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"
          alt=""
          className="h-9 w-9 rounded-full ring-2 ring-white dark:ring-slate-700"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">Tushar Gautam</p>
          <p className="truncate text-xs text-slate-400 dark:text-slate-500">Tushar@taskflow.app</p>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-100 bg-white/80 backdrop-blur-sm lg:block dark:border-slate-800 dark:bg-slate-900/80">
        <SidebarContent />
      </aside>

      {/* Mobile slide-out sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-soft-lg lg:hidden dark:bg-slate-900"
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-6 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
