import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function FloatingActionButton({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
      whileHover={{ scale: 1.08, rotate: 90 }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-glow sm:hidden"
      aria-label="Add task"
    >
      <Plus className="h-6 w-6" strokeWidth={2.4} />
    </motion.button>
  );
}
