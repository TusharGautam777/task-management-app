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
          src="https://api.dicebear.com/9.x/notionists/svg?seed=Priya&backgroundColor=e0e3ff"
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
