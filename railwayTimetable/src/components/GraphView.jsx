import React from "react";
import { motion } from "framer-motion";

const GraphView = ({ trains }) => {
  if (!trains || trains.length === 0) {
    return <p className="text-center text-gray-500">No train data available</p>;
  }

  /* --------- NODE POSITIONS (CIRCLE LAYOUT) --------- */
  const radius = 180;
  const centerX = 250;
  const centerY = 200;

  const nodes = trains.map((train, index) => {
    const angle = (index / trains.length) * 2 * Math.PI;

    return {
      id: train.id,
      name: train.name,
      color: train.color || "#2563eb",
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  /* --------- EDGES (CONFLICTS BASED ON TIME OVERLAP) --------- */
  const edges = [];

  for (let i = 0; i < trains.length; i++) {
    for (let j = i + 1; j < trains.length; j++) {
      const t1 = trains[i];
      const t2 = trains[j];

      const isConflict = !(
        t1.departure <= t2.arrival || t1.arrival >= t2.departure
      );

      if (isConflict) {
        edges.push({
          from: nodes[i],
          to: nodes[j],
        });
      }
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-indigo-600">Train Conflict Graph</h2>

      <div className="w-full flex justify-center">
        <svg width="500" height="400" className="border rounded-xl shadow-lg bg-white">

          {/* Lines (Edges) */}
          {edges.map((edge, index) => (
            <motion.line
              key={index}
              x1={edge.from.x}
              y1={edge.from.y}
              x2={edge.to.x}
              y2={edge.to.y}
              stroke="#999"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          ))}

          {/* Nodes (Trains) */}
          {nodes.map((node) => (
            <motion.g key={node.id} initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <circle
                cx={node.x}
                cy={node.y}
                r="28"
                fill={node.color}
                className="shadow-xl"
              />
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                fontSize="12"
                fill="white"
                fontWeight="bold"
              >
                {node.name}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      <p className="text-center text-gray-600 mt-4">
        Nodes = Trains &nbsp; | &nbsp; Edges = Time Conflicts
      </p>
    </div>
  );
};

export default GraphView;
