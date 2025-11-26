🚆 Railway Timetable Optimization
🔍 Graph Coloring–Based Train Scheduling System
<p align="center"> <img src="https://img.shields.io/badge/Algorithm-Graph%20Coloring-orange" /> <img src="https://img.shields.io/badge/Domain-Railway%20Scheduling-blue" /> <img src="https://img.shields.io/badge/Purpose-Timetable%20Optimization-green" /> <img src="https://img.shields.io/badge/Status-Active-success" /> </p>
📌 Project Overview

Railway networks often struggle with scheduling multiple trains on shared tracks without causing conflicts or delays.
To solve this, the project uses Graph Coloring, where:

Each train = a graph node

Conflict (same track + overlapping time) = an edge

Colors = time slots

By coloring the graph with the minimum number of colors, we ensure:

✔ Zero track conflicts
✔ Optimized time slot assignment
✔ Efficient track utilization
✔ Smooth timetable generation

🚀 Features
🔸 Graph Modeling of Train Schedules

Every train is represented as a vertex

Conflicts (overlap + same track) become edges

🔸 Graph Coloring Algorithms

Greedy Coloring

Backtracking Coloring (accurate but slower)

🔸 Automatic Conflict Detection

Overlapping time intervals

Trains using same track

Buffer/transition time handling

🔸 Interactive Visualizations

Conflict Graph

Train Timetable

Time Slot Coloring

Platform Usage Chart

Conflict Matrix

🔸 Dataset Support

Import CSV / JSON train schedules

Auto-parsing & conflict generation

🔸 Performance Metrics

Chromatic Number (minimum time slots required)

Delay Reduction

Track Utilization Score

🧠 Tech Stack
Component	Technology
Frontend	React (Vite)
Logic	JavaScript
Algorithms	Graph Coloring, Conflict Detection
Visualization	Custom Components + Charts
Data Format	CSV / JSON
📂 Project Structure
📦 railwayTimetable
 ┣ 📁 node_modules
 ┣ 📁 public
 ┣ 📁 src
 ┃ ┣ 📁 algorithms
 ┃ ┃ ┣ graphColoring.js
 ┃ ┃ ┣ conflictDetection.js
 ┃ ┣ 📁 assets
 ┃ ┣ 📁 components
 ┃ ┃ ┣ ColorResult.jsx
 ┃ ┃ ┣ ConflictMatrix.jsx
 ┃ ┃ ┣ GraphView.jsx
 ┃ ┃ ┣ Navbar.jsx
 ┃ ┃ ┣ PlatFormChart.jsx
 ┃ ┃ ┣ PlatFormChart.css
 ┃ ┃ ┣ TimeTable.jsx
 ┃ ┃ ┣ TrainCard.jsx
 ┃ ┃ ┣ TrainForm.jsx
 ┃ ┃ ┣ TrainList.jsx
 ┃ ┣ 📁 pages
 ┃ ┣ 📁 styles
 ┃ ┣ 📁 utils
 ┃ ┣ App.css
 ┃ ┣ App.jsx
 ┃ ┗ main.jsx
 ┣ package.json
 ┣ README.md

⚙️ How It Works
1️⃣ Load Train Data

Example input:

[
  { "train": "T1", "start": 9, "end": 12, "track": 1 },
  { "train": "T2", "start": 10, "end": 11, "track": 1 }
]

2️⃣ Build Conflict Graph

A conflict is created when:

Trains overlap in time

AND they run on the same track

If T1 overlaps T2 → Add edge (T1, T2)

3️⃣ Apply Graph Coloring

Each train is assigned a color = time slot.

Goal: Use minimum colors such that
➡ No two connected nodes share a color.

4️⃣ Generate Optimized Timetable

Output includes:

🟥 Time Slot Colors

📊 Platform Usage Chart

📘 Conflict Matrix

🔗 Interactive Graph Visualization
