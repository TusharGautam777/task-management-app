// Small, focused helpers shared across the app.

export function generateId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function formatDueDate(dateStr) {
  if (!dateStr) return "No due date";
  const date = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";
  if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`;
  if (diffDays <= 6) return `In ${diffDays}d`;

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function isOverdue(dateStr, status) {
  if (!dateStr || status === "completed") return false;
  const target = new Date(dateStr);
  target.setHours(23, 59, 59, 999);
  return target < new Date();
}

// Priority visual language — consistent across badges, borders, and filters.
export const PRIORITY_STYLES = {
  high: {
    label: "High",
    badge: "bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-100",
    dot: "bg-rose-500",
    bar: "from-rose-400 to-rose-500",
  },
  medium: {
    label: "Medium",
    badge: "bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100",
    dot: "bg-amber-500",
    bar: "from-amber-400 to-amber-500",
  },
  low: {
    label: "Low",
    badge: "bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-100",
    dot: "bg-emerald-500",
    bar: "from-emerald-400 to-emerald-500",
  },
};

// Deterministic color per category so tags stay stable across renders.
const CATEGORY_PALETTE = [
  "bg-brand-50 text-brand-600 ring-brand-100",
  "bg-sky-50 text-sky-600 ring-sky-100",
  "bg-violet-50 text-violet-600 ring-violet-100",
  "bg-teal-50 text-teal-600 ring-teal-100",
  "bg-fuchsia-50 text-fuchsia-600 ring-fuchsia-100",
  "bg-orange-50 text-orange-600 ring-orange-100",
];

export function categoryStyle(category) {
  if (!category) return `${CATEGORY_PALETTE[0]} ring-1 ring-inset`;
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % CATEGORY_PALETTE.length;
  return `${CATEGORY_PALETTE[index]} ring-1 ring-inset`;
}

export function statusLabel(status) {
  return { todo: "To do", "in-progress": "In progress", completed: "Completed" }[status] ?? status;
}
