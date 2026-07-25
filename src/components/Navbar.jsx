import { useState } from "react";
import { Menu, Bell, Sun, Moon, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "./SearchBar";
import Button from "./Button";
import { useTheme } from "../context/ThemeContext";

const NOTIFICATIONS = [
  { id: 1, text: "\u201cFix invoice rounding bug\u201d is due today.", time: "2h ago" },
  { id: 2, text: "You completed 3 tasks this week. Nice pace.", time: "1d ago" },
  { id: 3, text: "\u201cRenew analytics subscription\u201d is overdue.", time: "2d ago" },
];

export default function Navbar({ onMenuClick, onAddTask, title = "Dashboard" }) {
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100/80 bg-white/70 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/70">
      <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="font-display hidden text-lg font-bold text-slate-800 sm:block dark:text-white">
          {title}
        </h1>

        <div className="flex-1" />

        <div className="hidden max-w-xs flex-1 sm:block md:max-w-sm">
          <SearchBar />
        </div>

        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Toggle dark mode"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="block"
            >
              {theme === "light" ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
            </motion.span>
          </AnimatePresence>
        </button>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 z-20 mt-2 w-72 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft-lg dark:border-slate-800 dark:bg-slate-800"
                >
                  <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-700">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Notifications</p>
                  </div>
                  <ul className="max-h-72 overflow-y-auto">
                    {NOTIFICATIONS.map((n) => (
                      <li
                        key={n.id}
                        className="border-b border-slate-50 px-4 py-3 last:border-0 hover:bg-slate-50 dark:border-slate-700/60 dark:hover:bg-slate-700/40"
                      >
                        <p className="text-sm text-slate-600 dark:text-slate-300">{n.text}</p>
                        <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{n.time}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <img
          src="data:image/jpeg;base64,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"
          alt="Your avatar"
          className="h-8 w-8 rounded-full ring-2 ring-white sm:hidden dark:ring-slate-800"
        />

        <Button variant="primary" size="sm" icon={Plus} onClick={onAddTask} className="hidden sm:inline-flex">
          Add task
        </Button>
      </div>

      <div className="px-4 pb-3 sm:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
