import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import TaskList from "../components/TaskList";
import PageTransition from "../components/PageTransition";
import { useTasks } from "../context/TaskContext";

export default function MyTasks() {
  const { tasks, filterAndSort, toggleComplete, toggleImportant, searchQuery } = useTasks();
  const { openAddModal, openEditModal, requestDelete } = useOutletContext();

  const filtered = useMemo(() => filterAndSort(tasks), [tasks, filterAndSort]);

  return (
    <PageTransition>
      <div className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-800 dark:text-white">My Tasks</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">{filtered.length} of {tasks.length} tasks</p>
          </div>
          <FilterBar />
        </div>

        <TaskList
          tasks={filtered}
          onEdit={openEditModal}
          onDelete={requestDelete}
          onToggleComplete={toggleComplete}
          onToggleImportant={toggleImportant}
          onAddTask={openAddModal}
          emptyVariant={searchQuery ? "search" : "default"}
          emptyTitle={searchQuery ? "No matches found" : "No tasks yet"}
          emptyMessage={
            searchQuery
              ? `Nothing matches "${searchQuery}". Try a different search term.`
              : "Create your first task to start planning your day."
          }
        />
      </div>
    </PageTransition>
  );
}
