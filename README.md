
# HR Workflow Designer – Front‑End Prototype

This project is a functional prototype of an **HR Workflow Designer module** built with **React**, **Vite**, and **React Flow**.  
It allows HR admins to visually design workflows such as onboarding, approvals, or automated steps, configure each node, and run a simulation to test workflow logic.

This prototype was built with the goals of:
- Clean modular architecture  
- Extensible node system  
- Configurable dynamic forms  
- React Flow proficiency  
- A working simulation sandbox  
- Production‑style component organization  

---

## 🚀 How to Run the Project

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```

### 3. Access the app  
Open: **http://localhost:5173**

---

## 🧱 Architecture Overview

```
src/
 ├── api/
 │    └── mockApi.js          # Mock automation list + workflow simulation logic
 │
 ├── components/
 │    ├── WorkflowCanvas.jsx  # React Flow canvas, node/edge rendering and syncing
 │    ├── Sidebar.jsx         # Node creation panel
 │    ├── NodeFormPanel.jsx   # Dynamic forms per node type
 │    ├── SimulatePanel.jsx   # Workflow test/sandbox panel
 │    └── initialGraph.js     # Initial node + edge state (optional)
 │
 ├── store.js                 # Zustand store (source of truth for nodes/edges)
 ├── App.jsx                  # Layout shell + panels
 ├── main.jsx                 # React DOM bootstrap
 └── styles.css               # Basic styling
```

### Key Architectural Decisions

#### 1. **Zustand as the Source of Truth**
React Flow manages visual node state, but the project keeps a centralized, predictable **Zustand** store so:
- Node forms update the store  
- Store pushes updates into React Flow's state  
- React Flow interactions (drag, connect, remove) push updates back into the store  

This avoids sync drift and makes the workflow serializable at any time.

---

## 🧩 Node System

Each workflow step is a custom node type represented with a consistent interface:

- **Start Node**  
- **Task Node**  
- **Approval Node**  
- **Automated Step Node**  
- **End Node**

Every node is editable via the **NodeFormPanel**, which dynamically renders fields based on the node’s `nodeType`.

The design allows adding new node types by simply:
1. Defining the data structure  
2. Adding a button in the sidebar  
3. Adding a form case block  

---

## 🛠 Workflow Simulation / Sandbox

The **SimulatePanel**:
- Serializes the full workflow graph  
- Sends it to `simulateWorkflow()`  
- Performs a simple linear traversal:  
  - Starts at the first Start node  
  - Follows outgoing edges sequentially  
  - Logs execution steps  
  - Detects cycles/unreachable nodes  

Provides a step‑by‑step text log useful for validation.

---

## 📡 Mock API Layer

`src/api/mockApi.js` exports:

### `fetchAutomations()`
Returns automation definitions such as:
```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"] }
]
```

### `simulateWorkflow(workflow)`
Processes the graph and returns:
- Execution steps  
- Warnings for invalid structures  
- Errors for missing Start node  

This mirrors the real `/simulate` endpoint that would exist in a production backend.

---

## ✔ What Has Been Completed

### Core Required Features
- Fully working React Flow canvas  
- Add nodes from sidebar (Start, Task, Approval, Automated, End)  
- Select + edit nodes  
- Form‑driven, dynamic configuration  
- Store‑synchronized canvas (no stale data anywhere)  
- Edge creation from React Flow handles  
- Delete nodes/edges (native React Flow tools)  
- Full Workflow Simulation/Sandbox panel  
- Mock API providing automation definitions + simulation  
- Clean folder structure for readability  

### UI Behavior
- Right panel updates instantly as node fields are edited  
- Newly added nodes appear on the canvas with default values  
- Canvas auto‑syncs with node form state and vice versa  
- Simulation shows logs, warnings, and errors  

---

## ➕ What Would Be Added With More Time

### 1. Drag‑and‑Drop Sidebar
Allow dragging node types directly into the canvas instead of button creation.

### 2. Custom Node Components
Replace default React Flow node boxes with:
- Icons  
- Color themes  
- Status indicators  
This improves the professional visual feel.

### 3. Workflow Validation Layer
Real‑time validation such as:
- Only one Start node allowed  
- End node must have no outgoing edges  
- No cycles allowed  
- Orphan nodes detection  

### 4. Import / Export Workflow JSON
So users can save and load workflow definitions.

### 5. Undo / Redo
Using a reducer or Zustand middleware.

### 6. MSW‑based network mocks
To emulate backend endpoints:
- `GET /automations`
- `POST /simulate`

### 7. Auto‑layouting
Use Dagre or Elk.js for structured placement of nodes.

### 8. Minimap + zoom shortcuts customization
Better UX for large workflows.

---

## 📄 Summary

This prototype focuses on demonstrating:
- Strong architectural understanding  
- Practical React Flow knowledge  
- Dynamic form system design  
- Canvas‑to‑form state synchronization  
- Workflow simulation logic  
- Clean, maintainable front‑end structure  

It is structured intentionally to allow rapid extension into a fully production‑ready workflow builder.

---
