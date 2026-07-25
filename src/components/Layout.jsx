import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TaskModal from "./TaskModal";
import ConfirmDialog from "./ConfirmDialog";
import FloatingActionButton from "./FloatingActionButton";
import { useTasks } from "../context/TaskContext";

const PAGE_TITLES = {
  "/": "Dashboard",
  "/tasks": "My Tasks",
  "/completed": "Completed",
  "/important": "Important",
  "/calendar": "Calendar",
  "/settings": "Settings",
};

export default function Layout() {
  const location = useLocation();
  const { addTask, updateTask, deleteTask, categories } = useTasks();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmit = (formData) => {
    if (editingTask) {
      updateTask(editingTask.id, formData);
    } else {
      addTask(formData);
    }
  };

  const requestDelete = (id) => setConfirmDeleteId(id);
  const confirmDelete = () => {
    if (confirmDeleteId) deleteTask(confirmDeleteId);
    setConfirmDeleteId(null);
  };

  const title = PAGE_TITLES[location.pathname] ?? "TaskFlow";

  return (
    <div className="flex min-h-screen bg-[#f7f7fb] dark:bg-[#0e0f1a]">
      <Sidebar mobileOpen={mobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />

      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar onMenuClick={() => setMobileSidebarOpen(true)} onAddTask={openAddModal} title={title} />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <div key={location.pathname}>
              <Outlet context={{ openAddModal, openEditModal, requestDelete }} />
            </div>
          </AnimatePresence>
        </main>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Footer />
        </div>
      </div>

      <FloatingActionButton onClick={openAddModal} />

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTask}
        categories={categories}
      />

      <ConfirmDialog
        open={Boolean(confirmDeleteId)}
        title="Delete this task?"
        message="This can't be undone. The task will be permanently removed from your list."
        onConfirm={confirmDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
}
