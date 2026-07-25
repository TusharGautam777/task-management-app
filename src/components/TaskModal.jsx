import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Type, AlignLeft, Flag, Tag, Calendar, ListChecks } from "lucide-react";
import Button from "./Button";

const EMPTY_FORM = {
  title: "",
  description: "",
  priority: "medium",
  category: "",
  dueDate: "",
  status: "todo",
};

const FIELD_CLASS =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:focus:bg-slate-800";

export default function TaskModal({ open, onClose, onSubmit, initialData, categories = [] }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (open) {
      setForm(initialData ? { ...EMPTY_FORM, ...initialData } : EMPTY_FORM);
      setErrors({});
    }
  }, [open, initialData]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Give the task a name.";
    if (!form.dueDate) nextErrors.dueDate = "Pick a due date.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSubmit(form);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="my-8 w-full max-w-lg rounded-2xl bg-white shadow-soft-lg dark:bg-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4.5 dark:border-slate-700">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">
                    {isEditing ? "Edit task" : "Create task"}
                  </h2>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    {isEditing ? "Update the details below." : "Add a new task to your list."}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="max-h-[70vh] overflow-y-auto px-6 py-5">
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">Task name</label>
                    <div className="relative">
                      <Type className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        autoFocus
                        value={form.title}
                        onChange={handleChange("title")}
                        placeholder="e.g. Prepare investor update"
                        className={FIELD_CLASS}
                      />
                    </div>
                    {errors.title && <p className="mt-1 text-xs text-rose-500">{errors.title}</p>}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">Description</label>
                    <div className="relative">
                      <AlignLeft className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <textarea
                        value={form.description}
                        onChange={handleChange("description")}
                        rows={3}
                        placeholder="Add any useful context..."
                        className={`${FIELD_CLASS} resize-none pt-2.5`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">Priority</label>
                      <div className="relative">
                        <Flag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select value={form.priority} onChange={handleChange("priority")} className={`${FIELD_CLASS} appearance-none`}>
                          <option value="high">High</option>
                          <option value="medium">Medium</option>
                          <option value="low">Low</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">Category</label>
                      <div className="relative">
                        <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          value={form.category}
                          onChange={handleChange("category")}
                          placeholder="e.g. Design"
                          list="category-suggestions"
                          className={FIELD_CLASS}
                        />
                        <datalist id="category-suggestions">
                          {categories.map((c) => (
                            <option key={c} value={c} />
                          ))}
                        </datalist>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">Due date</label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input type="date" value={form.dueDate} onChange={handleChange("dueDate")} className={FIELD_CLASS} />
                      </div>
                      {errors.dueDate && <p className="mt-1 text-xs text-rose-500">{errors.dueDate}</p>}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">Status</label>
                      <div className="relative">
                        <ListChecks className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select value={form.status} onChange={handleChange("status")} className={`${FIELD_CLASS} appearance-none`}>
                          <option value="todo">To do</option>
                          <option value="in-progress">In progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-5 dark:border-slate-700">
                  <Button type="button" variant="secondary" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    {isEditing ? "Save changes" : "Create task"}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
