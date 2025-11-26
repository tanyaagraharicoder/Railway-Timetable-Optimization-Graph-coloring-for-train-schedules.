import { motion } from "framer-motion";
import { Train } from "lucide-react";

export default function ColorResult({ coloredTrains }) {
  if (!coloredTrains || coloredTrains.length === 0) {
    return null;
  }

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        Platform Assignment (Coloring Result)
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {coloredTrains.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            className="shadow-lg p-5 rounded-xl border bg-white"
          >
            <div className="flex gap-3 items-center">
              <Train className="text-blue-600" size={26} />
              <h3 className="text-xl font-semibold">{t.trainName}</h3>
            </div>

            <div className="mt-3 text-gray-700 space-y-1">
              <p><strong>Arrival:</strong> {t.arrival}</p>
              <p><strong>Departure:</strong> {t.departure}</p>
              <p>
                <strong>Assigned Platform:</strong>{" "}
                <span className="px-3 py-1 rounded-full text-white font-semibold"
                  style={{ backgroundColor: t.color }}>
                  {t.platformName}
                </span>
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
