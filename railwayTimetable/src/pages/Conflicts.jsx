import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

const Conflicts = ({ conflicts = [] }) => {
  return (
    <div className="p-6 space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Train Conflicts
      </motion.h1>

      {conflicts.length === 0 ? (
        <div className="text-center opacity-50 text-xl">No conflicts detected 🎉</div>
      ) : (
        <div className="space-y-4">
          {conflicts.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-100 dark:bg-red-900/40 p-4 rounded-lg flex items-center gap-3"
            >
              <AlertTriangle className="text-red-600 dark:text-red-400" />
              <p>
                <strong>{c.trainA}</strong> conflicts with <strong>{c.trainB}</strong>
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Conflicts;
