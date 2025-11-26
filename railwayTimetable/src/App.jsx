import { useState, useEffect } from "react";
import "./styles/global.css";

// Components
import TrainForm from "./components/TrainForm";
import TrainList from "./components/TrainList";
import ConflictMatrix from "./components/ConflictMatrix";
import ColorResult from "./components/ColorResult";
import TimeTable from "./components/TimeTable";
import PlatFormChart from "./components/PlatFormChart";
import GraphView from "./components/GraphView";

// Algorithms
import { buildGraph } from "./algorithms/GraphBuilder";
import { applyColoring } from "./algorithms/ColoringEngine";

// Demo Data
import data from "./data.json";

function App() {
  const [trains, setTrains] = useState([]);
  const [editingTrain, setEditingTrain] = useState(null);
  const [coloredTrains, setColoredTrains] = useState([]);

  // Coloring Logic
  const colorTrains = (list) => {
    const graph = buildGraph(list);
    const colored = applyColoring(graph);
    setColoredTrains(colored);
  };

  // Load demo data once
  useEffect(() => {
    setTrains(data.trains);
    colorTrains(data.trains);
  }, []);

  // Add / Edit Train
  const handleAddTrain = (train) => {
    const updatedList = editingTrain
      ? trains.map((t) => (t.id === editingTrain.id ? train : t))
      : [...trains, train];

    setEditingTrain(null);
    setTrains(updatedList);
    colorTrains(updatedList);
  };

  // Delete Train
  const handleDelete = (id) => {
    const updated = trains.filter((t) => t.id !== id);
    setTrains(updated);
    colorTrains(updated);
  };

  return (
    <>
      {/* ==============================
           SIDEBAR 
      =============================== */}
      <div className="sidebar">
        <h2>🚆 Railway AI</h2>

        <a href="#dashboard" className="active">Dashboard</a>
        <a href="#manage">Manage Trains</a>
        <a href="#conflicts">Conflicts</a>
        <a href="#visual">Visualization</a>
        <a href="#platform">Platform Chart</a>
      </div>

      {/* ==============================
           MAIN CONTENT
      =============================== */}
      <div className="main-content">

        <div id="dashboard" className="page-title">Dashboard</div>

        {/* Manage Form */}
        <div id="manage" className="glass-card">
          <TrainForm 
            onAddTrain={handleAddTrain} 
            editData={editingTrain} 
          />
        </div>

        {/* Train List */}
        <div className="glass-card">
          <TrainList 
            trains={trains} 
            onDelete={handleDelete} 
            onEdit={setEditingTrain} 
          />
        </div>

        {/* Conflict Matrix */}
        {trains.length > 1 && (
          <div id="conflicts" className="glass-card overflow-x-auto">
            <ConflictMatrix trains={trains} />
          </div>
        )}

        {/* Color Result */}
        {coloredTrains.length > 0 && (
          <div className="glass-card">
            <ColorResult coloredTrains={coloredTrains} />
          </div>
        )}

        {/* Graph View */}
        {coloredTrains.length > 0 && (
          <div id="visual" className="glass-card">
            <GraphView trains={coloredTrains} />
          </div>
        )}

        {/* Time Table View */}
        {coloredTrains.length > 0 && (
          <div className="glass-card overflow-x-auto">
            <TimeTable coloredTrains={coloredTrains} />
          </div>
        )}

        {/* Platform Chart */}
        {coloredTrains.length > 0 && (
          <div id="platform" className="glass-card">
            {/* Pass trains for chart */}
            <PlatFormChart coloredTrains={coloredTrains} />
          </div>
        )}
        
         
      </div>
    </>
  );
}

export default App;
