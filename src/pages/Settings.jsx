import { useState } from "react";
import { Moon, Sun, Trash2, Download, Bell } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import ConfirmDialog from "../components/ConfirmDialog";
import { useTheme } from "../context/ThemeContext";
import { useTasks } from "../context/TaskContext";

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
        checked ? "bg-brand-500" : "bg-slate-200 dark:bg-slate-600"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? "translate-x-[22px]" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

function SettingsRow({ icon: Icon, title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 dark:bg-slate-700 dark:text-slate-300">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</p>
          {description && <p className="text-xs text-slate-400 dark:text-slate-500">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { tasks } = useTasks();
  const [notifications, setNotifications] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "taskflow-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    window.localStorage.removeItem("taskflow.tasks");
    window.location.reload();
  };

  return (
    <PageTransition>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-800 dark:text-white">Settings</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage your preferences and data.</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-800/60">
          <div className="mb-1 flex items-center gap-3">
            <img
              src="https://api.dicebear.com/9.x/notionists/svg?seed=Priya&backgroundColor=e0e3ff"
              alt=""
              className="h-14 w-14 rounded-full ring-4 ring-brand-50 dark:ring-slate-700"
            />
            <div>
              <p className="font-display text-base font-bold text-slate-800 dark:text-white">Priya Nair</p>
              <p className="text-sm text-slate-400">priya@taskflow.app</p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white px-5 shadow-soft dark:divide-slate-700 dark:border-slate-800 dark:bg-slate-800/60">
          <SettingsRow icon={theme === "light" ? Moon : Sun} title="Dark mode" description="Switch between light and dark themes">
            <Toggle checked={theme === "dark"} onChange={toggleTheme} />
          </SettingsRow>
          <SettingsRow icon={Bell} title="Notifications" description="Get reminders about due tasks">
            <Toggle checked={notifications} onChange={setNotifications} />
          </SettingsRow>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-800/60">
          <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">Data</h3>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" icon={Download} onClick={handleExport}>
              Export tasks
            </Button>
            <Button variant="danger" icon={Trash2} onClick={() => setConfirmReset(true)}>
              Reset all data
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all data?"
        message="This clears every task from local storage and restores the sample tasks. This can't be undone."
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      />
    </PageTransition>
  );
}
