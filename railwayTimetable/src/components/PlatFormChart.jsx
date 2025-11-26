import React from "react";
import "./PlatFormChart.css"; // optional, for extra styling

function PlatFormChart({ coloredTrains }) {
  // Determine total platforms from trains dynamically
  const totalPlatforms = Math.max(...coloredTrains.map((t) => t.platform));

  // Determine time range
  const startTime = Math.min(...coloredTrains.map((t) => t.arrivalMinutes));
  const endTime = Math.max(...coloredTrains.map((t) => t.departureMinutes));

  // Convert minutes to position (%)
  const timeToPercent = (minutes) => ((minutes - startTime) / (endTime - startTime)) * 100;

  return (
    <div className="platform-chart-container">
      <h3 className="chart-title">Platform Usage Chart</h3>
      <div className="platform-chart">
        {Array.from({ length: totalPlatforms }, (_, i) => (
          <div key={i} className="platform-row">
            <div className="platform-label">P{i + 1}</div>
            <div className="platform-bar-container">
              {coloredTrains
                .filter((t) => t.platform === i + 1)
                .map((train) => {
                  const left = timeToPercent(train.arrivalMinutes);
                  const width = timeToPercent(train.departureMinutes) - left;
                  return (
                    <div
                      key={train.id}
                      className="train-bar"
                      style={{
                        left: `${left}%`,
                        width: `${width}%`,
                        backgroundColor: train.color || "#60a5fa",
                      }}
                      title={`${train.name} (${train.arrival} → ${train.departure})`}
                    >
                      {train.name}
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlatFormChart;
