// --------------------------------------------------------------
// GraphBuilder.js
// Creates an undirected graph based on train time conflicts
// --------------------------------------------------------------

export function buildGraph(trains) {
  const nodes = trains.map((train) => ({
    id: train.id,
    data: train,
  }));

  const edges = [];

  // Check pairwise conflicts
  for (let i = 0; i < trains.length; i++) {
    for (let j = i + 1; j < trains.length; j++) {
      const t1 = trains[i];
      const t2 = trains[j];

      const conflict = !(
        t1.departure <= t2.arrival || t1.arrival >= t2.departure
      );

      if (conflict) {
        edges.push({
          from: t1.id,
          to: t2.id,
        });
      }
    }
  }

  return { nodes, edges };
}
