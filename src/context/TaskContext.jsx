import { createContext, useContext, useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { sampleTasks } from "../data/sampleTasks";
import { generateId } from "../utils/helpers";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("taskflow.tasks", sampleTasks);
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("dueDate");
  const [lastAddedId, setLastAddedId] = useState(null);

  const addTask = (task) => {
    const newTask = {
      id: generateId(),
      progress: task.status === "completed" ? 100 : 0,
      important: false,
      createdAt: Date.now(),
      ...task,
    };
    setTasks((prev) => [newTask, ...prev]);
    setLastAddedId(newTask.id);
    return newTask;
  };

  const updateTask = (id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: t.status === "completed" ? "todo" : "completed",
              progress: t.status === "completed" ? t.progress : 100,
            }
          : t
      )
    );
  };

  const toggleImportant = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, important: !t.important } : t)));
  };

  const categories = useMemo(() => {
    return [...new Set(tasks.map((t) => t.category).filter(Boolean))].sort();
  }, [tasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const pending = total - completed;
    const highPriority = tasks.filter((t) => t.priority === "high" && t.status !== "completed").length;
    return { total, completed, pending, highPriority };
  }, [tasks]);

  const filterAndSort = (list) => {
    let result = list;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.category?.toLowerCase().includes(q)
      );
    }

    if (priorityFilter !== "all") {
      result = result.filter((t) => t.priority === priorityFilter);
    }

    if (categoryFilter !== "all") {
      result = result.filter((t) => t.category === categoryFilter);
    }

    const sorted = [...result].sort((a, b) => {
      switch (sortBy) {
        case "dueDate":
          return new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31");
        case "priority": {
          const order = { high: 0, medium: 1, low: 2 };
          return order[a.priority] - order[b.priority];
        }
        case "newest":
          return b.createdAt - a.createdAt;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return sorted;
  };

  const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    toggleImportant,
    categories,
    stats,
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    filterAndSort,
    lastAddedId,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within a TaskProvider");
  return ctx;
}
