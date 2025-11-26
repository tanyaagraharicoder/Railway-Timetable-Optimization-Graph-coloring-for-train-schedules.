// --------------------------------------------------------------
// ColoringEngine.js
// Applies Greedy Graph Coloring to assign platforms & colors
// --------------------------------------------------------------

const PLATFORM_COLORS = [
  "#2563eb", // Blue
  "#16a34a", // Green
  "#dc2626", // Red
  "#9333ea", // Purple
  "#ea580c", // Orange
  "#14b8a6", // Teal
];

export function applyColoring(graph) {
  const { nodes, edges } = graph;

  // Adjacency list
  const adjacency = {};
  nodes.forEach((node) => (adjacency[node.id] = []));

  edges.forEach((edge) => {
    adjacency[edge.from].push(edge.to);
    adjacency[edge.to].push(edge.from);
  });

  // Coloring result
  const colorAssignment = {};

  // Sort nodes by degree (better greedy)
  const sortedNodes = [...nodes].sort(
    (a, b) => adjacency[b.id].length - adjacency[a.id].length
  );

  // Assign colors greedily
  sortedNodes.forEach((node) => {
    const bannedColors = new Set();

    adjacency[node.id].forEach((neighborId) => {
      if (colorAssignment[neighborId]) {
        bannedColors.add(colorAssignment[neighborId]);
      }
    });

    let chosenColor = PLATFORM_COLORS.find((c) => !bannedColors.has(c));

    if (!chosenColor) {
      chosenColor = "#000"; // fallback if too many conflicts
    }

    colorAssignment[node.id] = chosenColor;
  });

  // Return updated train list
  return nodes.map((node) => {
    const assignedColor = colorAssignment[node.id];
    const platformNumber = PLATFORM_COLORS.indexOf(assignedColor) + 1;

    return {
      ...node.data,
      color: assignedColor,
      platformName:
        platformNumber > 0 ? `Platform ${platformNumber}` : "Extra Track",
    };
  });
}
