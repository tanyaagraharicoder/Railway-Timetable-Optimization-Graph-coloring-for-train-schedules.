import { motion } from "framer-motion";
import { Clock, Train } from "lucide-react";

export default function TimeTable({ trains }) {
  if (!trains || trains.length === 0) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-500 mt-4"
      >
        No trains available to generate timetable.
      </motion.p>
    );
  }

  // Sort trains by arrival time
  const sorted = [...trains].sort((a, b) =>
    a.arrival.localeCompare(b.arrival)
  );

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
        <Clock size={26} /> Train Timetable (Timeline)
      </h2>

      <div className="mt-6 relative border-l-4 border-blue-500 pl-6">
        {sorted.map((train, index) => (
          <motion.div
            key={train.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className="mb-10 relative"
          >
            {/* Dot on the line */}
            <div className="absolute -left-[33px] top-1">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-6 h-6 rounded-full bg-blue-600 shadow-md"
              ></motion.div>
            </div>

            {/* Card */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white shadow-lg rounded-xl p-5 border"
            >
              <div className="flex items-center gap-3">
                <Train size={26} className="text-blue-600" />
                <h3 className="text-xl font-semibold">{train.trainName}</h3>
              </div>

              <div className="mt-3 text-gray-700 space-y-1">
                <p>
                  <strong>Arrival: </strong>
                  {train.arrival}
                </p>
                <p>
                  <strong>Departure: </strong>
                  {train.departure}
                </p>
                <p>
                  <strong>Platform: </strong>
                  <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-sm">
                    {train.platform}
                  </span>
                </p>
              </div>

              {/* Time Bar */}
              <div className="mt-4 w-full bg-gray-200 h-2 rounded-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1 }}
                  className="h-2 rounded-full bg-blue-500"
                ></motion.div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
