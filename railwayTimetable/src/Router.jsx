import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ManageTrains from "./pages/ManageTrains";
import Conflicts from "./pages/Conflicts";
import Optimization from "./pages/Optimization";
import Visualization from "./pages/Visualization";

const Router = ({
  trains,
  coloredTrains,
  editingTrain,
  onAddTrain,
  onDelete,
  onEdit,
  conflicts
}) => {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="mt-24 max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Dashboard trains={trains} coloredTrains={coloredTrains} />} />

          <Route
            path="/manage"
            element={
              <ManageTrains
                trains={trains}
                editingTrain={editingTrain}
                onAddTrain={onAddTrain}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            }
          />

          <Route path="/conflicts" element={<Conflicts conflicts={conflicts} />} />

          <Route
            path="/optimization"
            element={<Optimization trains={trains} coloredTrains={coloredTrains} />}
          />

          <Route
            path="/visualization"
            element={<Visualization coloredTrains={coloredTrains} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default Router;
