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
          src="https://api.dicebear.com/9.x/notionists/svg?seed=Priya&backgroundColor=e0e3ff"
          alt=""
          className="h-9 w-9 rounded-full ring-2 ring-white dark:ring-slate-700"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">Priya Nair</p>
          <p className="truncate text-xs text-slate-400 dark:text-slate-500">priya@taskflow.app</p>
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
