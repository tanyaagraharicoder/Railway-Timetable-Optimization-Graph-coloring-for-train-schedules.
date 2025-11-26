// src/components/TrainList.jsx
import { motion } from "framer-motion";
import TrainCard from "./TrainCard";

export default function TrainList({ trains, onDelete, onEdit }) {
  if (trains.length === 0) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-500 mt-6"
      >
        No trains added yet.
      </motion.p>
    );
  }

  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-2xl font-bold text-blue-600">Train Schedules</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {trains.map((train) => (
          <TrainCard
            key={train.id}
            train={train}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
