import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { X, Check, Download, Search, Info } from "lucide-react";

// -----------------------------
// Helper Functions
// -----------------------------
function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function isOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

// -----------------------------
// Main Component
// -----------------------------
export default function ConflictMatrix({ trains }) {
  const [showPlatformAware, setShowPlatformAware] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedPair, setSelectedPair] = useState(null);

  // Filtered trains
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return trains.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        String(t.platform).includes(q)
    );
  }, [trains, query]);

  // Conflict matrix
  const matrix = useMemo(() => {
    const n = filtered.length;
    const m = Array.from({ length: n }, () => Array(n).fill(false));

    const times = filtered.map((t) => ({
      start: timeToMinutes(t.arrival),
      end: timeToMinutes(t.departure),
      platform: t.platform,
    }));

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const overlap = isOverlap(times[i].start, times[i].end, times[j].start, times[j].end);
        if (!overlap) continue;
        m[i][j] = showPlatformAware
          ? times[i].platform === times[j].platform
          : true;
      }
    }
    return m;
  }, [filtered, showPlatformAware]);

  // Export CSV
  const exportCSV = () => {
    const header = ["Train", ...filtered.map((t) => t.name)];
    const rows = filtered.map((t, i) => [
      t.name,
      ...matrix[i].map((c) => (c ? "Conflict" : "OK")),
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `conflict-matrix.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0a0f1f] via-[#0f172a] to-[#1e293b] p-6 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-6xl glass-card mb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              Conflict Matrix <Info size={20} />
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Visualize time conflicts between trains.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search train / platform..."
                className="pl-9 pr-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <label className="flex items-center gap-2 text-gray-300">
              <input
                type="checkbox"
                checked={showPlatformAware}
                onChange={(e) => setShowPlatformAware(e.target.checked)}
                className="w-4 h-4"
              />
              Platform-aware
            </label>

            <button
              onClick={exportCSV}
              className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-500"
            >
              <Download size={16} /> Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Matrix Table */}
      <div className="w-full max-w-6xl overflow-auto glass-card p-4">
        <table className="min-w-full border-collapse text-center">
       <thead>
  <tr>
    <th className="sticky left-0 bg-blue-700 text-white px-2 py-1 z-20">Train</th>
    {filtered.map((t) => (
      <th key={t.id} className="px-2 py-1 bg-blue-800 text-white">
        {`${t.name} • ${t.arrival} → ${t.departure} • P${t.platform}`}
      </th>
    ))}
  </tr>
</thead>
<tbody>
  {filtered.map((row, i) => (
    <tr key={row.id}>
      <td className="sticky left-0 bg-blue-700 text-white px-2 py-1 z-10">
        {`${row.name} • ${row.arrival} → ${row.departure} • P${row.platform}`}
      </td>
      {filtered.map((col, j) => {
        const status = i === j ? "—" : matrix[i][j] ? "Conflict" : "OK";
        const className =
          status === "Conflict"
            ? "bg-red-600 text-white font-semibold"
            : status === "OK"
            ? "bg-green-600 text-white font-semibold"
            : "bg-gray-500 text-white font-semibold";
        return (
          <td key={col.id} className={`${className} px-2 py-1`}>
            {status}
          </td>
        );
      })}
    </tr>
  ))}
</tbody>

          <tbody>
            {filtered.map((row, i) => (
              <tr key={row.id}>
                <td className="sticky left-0 bg-blue-700 text-white px-2 py-1 z-10">
                  {`${row.arrival} → ${row.departure} • P${row.platform}`}
                </td>
                {filtered.map((col, j) => {
                  const status = i === j ? "—" : matrix[i][j] ? "Conflict" : "OK";
                  const className =
                    status === "Conflict"
                      ? "bg-red-600 text-white font-semibold"
                      : status === "OK"
                      ? "bg-green-600 text-white font-semibold"
                      : "bg-gray-500 text-white font-semibold";
                  return (
                    <td key={col.id} className={`${className} px-2 py-1`}>
                      {status}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
