// src/components/TrainCard.jsx
export default function TrainCard({ train, onEdit, onDelete }) {
  return (
    <div
      className="train-item glass-card p-4"
      style={{ borderLeft: `6px solid ${train.color || "#60a5fa"}` }} // optional color coding
    >
      <h3 className="train-name font-semibold text-lg">{train.name}</h3>
      <p>Arrival: {train.arrival}</p>
      <p>Departure: {train.departure}</p>
      <p>Platform: {train.platformName}</p>

      <div className="mt-3 flex gap-2">
        <button onClick={() => onEdit(train)} className="btn">Edit</button>
        <button onClick={() => onDelete(train.id)} className="btn">Delete</button>
      </div>
    </div>
  );
}
