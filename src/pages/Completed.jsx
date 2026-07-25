import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import TaskList from "../components/TaskList";
import PageTransition from "../components/PageTransition";
import { useTasks } from "../context/TaskContext";

export default function Completed() {
  const { tasks, filterAndSort, toggleComplete, toggleImportant } = useTasks();
  const { openAddModal, openEditModal, requestDelete } = useOutletContext();

  const completed = useMemo(
    () => filterAndSort(tasks.filter((t) => t.status === "completed")),
    [tasks, filterAndSort]
  );

  return (
    <PageTransition>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-800 dark:text-white">Completed</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {completed.length} {completed.length === 1 ? "task" : "tasks"} finished — nice work.
          </p>
        </div>

        <TaskList
          tasks={completed}
          onEdit={openEditModal}
          onDelete={requestDelete}
          onToggleComplete={toggleComplete}
          onToggleImportant={toggleImportant}
          onAddTask={openAddModal}
          emptyTitle="Nothing completed yet"
          emptyMessage="Finished tasks will show up here so you can look back on your progress."
        />
      </div>
    </PageTransition>
  );
}
