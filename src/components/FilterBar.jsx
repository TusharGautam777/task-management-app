import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { useTasks } from "../context/TaskContext";

const PRIORITIES = [
  { value: "all", label: "All priorities" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const SORTS = [
  { value: "dueDate", label: "Due date" },
  { value: "priority", label: "Priority" },
  { value: "newest", label: "Newest" },
  { value: "title", label: "Title (A–Z)" },
];

function Select({ icon: Icon, value, onChange, options }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-600 outline-none transition-colors hover:border-slate-300 focus:border-brand-300 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" viewBox="0 0 12 12" fill="none">
        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function FilterBar() {
  const {
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    categories,
  } = useTasks();

  const categoryOptions = [{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c, label: c }))];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select icon={SlidersHorizontal} value={priorityFilter} onChange={setPriorityFilter} options={PRIORITIES} />
      <Select icon={SlidersHorizontal} value={categoryFilter} onChange={setCategoryFilter} options={categoryOptions} />
      <Select icon={ArrowUpDown} value={sortBy} onChange={setSortBy} options={SORTS} />
    </div>
  );
}
