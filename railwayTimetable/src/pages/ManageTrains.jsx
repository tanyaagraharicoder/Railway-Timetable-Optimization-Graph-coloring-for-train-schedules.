import TrainForm from "../components/TrainForm";
import TrainList from "../components/TrainList";
import { motion } from "framer-motion";

const ManageTrains = ({ trains, onAddTrain, onDelete, onEdit, editingTrain }) => {
  return (
    <div className="p-6 space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Manage Trains
      </motion.h1>

      <TrainForm onAddTrain={onAddTrain} editData={editingTrain} />
      <TrainList trains={trains} onDelete={onDelete} onEdit={onEdit} />
    </div>
  );
};

export default ManageTrains;
