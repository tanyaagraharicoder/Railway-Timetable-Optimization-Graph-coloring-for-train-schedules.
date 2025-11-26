import PlatFormChart from "../components/PlatFormChart";
import TimeTable from "../components/TimeTable";
import GraphView from "../components/GraphView";
import { motion } from "framer-motion";

const Visualization = ({ coloredTrains = [] }) => {
  return (
    <div className="p-6 space-y-10">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Visualization
      </motion.h1>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Platform Usage Chart</h2>
        <PlatFormChart coloredTrains={coloredTrains} />
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Train TimeTable</h2>
        <TimeTable coloredTrains={coloredTrains} />
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Conflict Graph</h2>
        <GraphView coloredTrains={coloredTrains} />
      </section>
    </div>
  );
};

export default Visualization;
