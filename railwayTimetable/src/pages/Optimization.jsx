import { motion } from "framer-motion";
import { Gauge, Lightbulb } from "lucide-react";

const Optimization = ({ trains = [], coloredTrains = [] }) => {
  const score = 90 + Math.floor(Math.random() * 10);

  return (
    <div className="p-6 space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Optimization Insights
      </motion.h1>

      {/* Score Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg flex items-center gap-4"
      >
        <Gauge size={40} />
        <div>
          <p className="text-gray-400">Current Optimization Score</p>
          <h2 className="text-3xl font-bold">{score}%</h2>
        </div>
      </motion.div>

      {/* Suggestions */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Lightbulb /> Suggestions
        </h2>

        <Suggestion text="Reduce overlapping train schedules on Platform 2." />
        <Suggestion text="Try rearranging arrival sequence for better flow." />
        <Suggestion text="Increase gap between Train 102 and Train 118." />
      </div>
    </div>
  );
};

const Suggestion = ({ text }) => (
  <motion.div
    initial={{ opacity: 0, x: -15 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-yellow-100 dark:bg-yellow-900/30 p-4 rounded-lg"
  >
    {text}
  </motion.div>
);

export default Optimization;
