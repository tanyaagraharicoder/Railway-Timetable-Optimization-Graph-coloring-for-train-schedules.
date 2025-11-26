// utils/helpers.js

/* ---------------------------------------------------
   Convert "HH:MM" to minutes
--------------------------------------------------- */
export function timeToMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/* ---------------------------------------------------
   Check if two trains overlap
--------------------------------------------------- */
export function isOverlapping(t1, t2) {
  return (
    timeToMinutes(t1.arrival) < timeToMinutes(t2.departure) &&
    timeToMinutes(t2.arrival) < timeToMinutes(t1.departure)
  );
}

/* ---------------------------------------------------
   Generate a random pastel color (for UI)
--------------------------------------------------- */
export function randomColor() {
  const r = Math.floor(Math.random() * 155 + 100);
  const g = Math.floor(Math.random() * 155 + 100);
  const b = Math.floor(Math.random() * 155 + 100);
  return `rgb(${r}, ${g}, ${b})`;
}

/* ---------------------------------------------------
   Sort trains by arrival time
--------------------------------------------------- */
export function sortTrains(list) {
  return [...list].sort(
    (a, b) => timeToMinutes(a.arrival) - timeToMinutes(b.arrival)
  );
}

/* ---------------------------------------------------
   Generate simple unique ID
--------------------------------------------------- */
export function generateID() {
  return "_" + Math.random().toString(36).substr(2, 9);
}
export const formatTime = (t) => t.replace(":", ".");
export const randomID = () => Math.random().toString(36).substring(2, 8);

