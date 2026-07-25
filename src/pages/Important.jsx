import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import TaskList from "../components/TaskList";
import PageTransition from "../components/PageTransition";
import { useTasks } from "../context/TaskContext";

export default function Important() {
  const { tasks, filterAndSort, toggleComplete, toggleImportant } = useTasks();
  const { openAddModal, openEditModal, requestDelete } = useOutletContext();

  const important = useMemo(
    () => filterAndSort(tasks.filter((t) => t.important)),
    [tasks, filterAndSort]
  );

  return (
    <PageTransition>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-800 dark:text-white">Important</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Starred tasks that need extra attention.</p>
        </div>

        <TaskList
          tasks={important}
          onEdit={openEditModal}
          onDelete={requestDelete}
          onToggleComplete={toggleComplete}
          onToggleImportant={toggleImportant}
          onAddTask={openAddModal}
          emptyTitle="Nothing starred yet"
          emptyMessage="Tap the star on any task to pin it here for quick access."
        />
      </div>
    </PageTransition>
  );
}
