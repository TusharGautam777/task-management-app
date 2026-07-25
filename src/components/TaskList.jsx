import { AnimatePresence, motion } from "framer-motion";
import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";
import Loader from "./Loader";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

export default function TaskList({
  tasks,
  loading,
  onEdit,
  onDelete,
  onToggleComplete,
  onToggleImportant,
  onAddTask,
  emptyVariant = "default",
  emptyTitle,
  emptyMessage,
}) {
  if (loading) return <Loader />;

  if (tasks.length === 0) {
    return (
      <EmptyState
        variant={emptyVariant}
        title={emptyTitle}
        message={emptyMessage}
        actionLabel="Add task"
        onAction={emptyVariant === "search" ? undefined : onAddTask}
      />
    );
  }

  return (
    <motion.ul
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
            onToggleImportant={onToggleImportant}
          />
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
