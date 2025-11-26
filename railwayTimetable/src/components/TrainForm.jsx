import { useState } from "react";
import { motion } from "framer-motion";

export default function TrainForm({ onAddTrain }) {
  const [trainName, setTrainName] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [platform, setPlatform] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!trainName || !arrival || !departure || !platform) {
      setError("All fields are required!");
      return;
    }

    const newTrain = {
  id: Date.now(),
  name: trainName, // <- this is required
  arrival,
  departure,
  platformName: "", // will be set by coloring logic
};

    onAddTrain(newTrain);

    setTrainName("");
    setArrival("");
    setDeparture("");
    setPlatform("");
    setError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg mx-auto bg-white shadow-xl p-6 rounded-xl mt-8"
    >
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        Add Train Schedule
      </h2>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-600 text-sm mb-2"
        >
          {error}
        </motion.p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Train Name */}
        <div>
          <label className="text-gray-700 font-medium">Train Name</label>
          <input
            type="text"
            value={trainName}
            onChange={(e) => setTrainName(e.target.value)}
            placeholder="Enter train name"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Arrival Time */}
        <div>
          <label className="text-gray-700 font-medium">Arrival Time</label>
          <input
            type="time"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Departure Time */}
        <div>
          <label className="text-gray-700 font-medium">Departure Time</label>
          <input
            type="time"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Platform Number */}
        <div>
          <label className="text-gray-700 font-medium">Platform Number</label>
          <input
            type="number"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            placeholder="1, 2, 3..."
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold shadow-md hover:bg-blue-700"
        >
          Add Train
        </motion.button>
      </form>
    </motion.div>
  );
}
