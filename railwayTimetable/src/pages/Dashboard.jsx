import { motion } from "framer-motion";
import { Train, BarChart3, AlertTriangle, Gauge } from "lucide-react";

const Dashboard = ({ trains = [], coloredTrains = [] }) => {
  return (
    <div className="space-y-8 p-6">
      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Dashboard
      </motion.h1>

      {/* STATS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Trains" value={trains.length} icon={<Train />} />
        <StatCard title="Colored Trains" value={coloredTrains.length} icon={<BarChart3 />} />
        <StatCard title="Conflicts" value={0} icon={<AlertTriangle />} />
        <StatCard title="Optimization Score" value="92%" icon={<Gauge />} />
      </div>

      {/* Upcoming Trains */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Upcoming Trains</h2>
        <ul className="space-y-3">
          {trains.slice(0, 5).map((t) => (
            <li key={t.id} className="flex justify-between bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
              <span className="font-medium">{t.name}</span>
              <span className="opacity-75">Arrives: {t.arrival}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow-lg flex items-center gap-4"
  >
    <div className="p-3 rounded-full bg-gray-200 dark:bg-gray-800">{icon}</div>
    <div>
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  </motion.div>
);

export default Dashboard;
