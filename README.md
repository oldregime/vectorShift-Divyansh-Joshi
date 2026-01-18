# vectorShift-Divyansh-Joshi

## VectorShift – Frontend Technical Assessment

**Submitted by:** Divyansh Joshi  
**Applied via:** Y Combinator

---

## What I Built

A visual pipeline builder using **React + React Flow** (frontend) and **FastAPI** (backend).

### 1) Node Abstraction
Created a shared `BaseNode` component ([frontend/src/nodes/BaseNode.js](frontend/src/nodes/BaseNode.js)) that standardizes node layout, handles, and styling. Adding a new node type requires only:
- Title/subtitle
- Handle definitions (inputs/outputs)
- Body content

**5 additional demo nodes** to prove extensibility: Combine, Condition, HTTP, JSON Parse, Memory.

### 2) Styling
- **Theme toggle** (light/dark) with localStorage persistence
- Colors inspired by [vectorshift.ai](https://vectorshift.ai)
- Layout feel referenced from [docs.vectorshift.ai](https://docs.vectorshift.ai/introduction)
- Docs-style sidebar navigation
- **Properties panel** (right side) for selected node editing
- **Status strip** showing live node/edge count + DAG status

### 3) Text Node Logic
The Text node features:
- **Auto-resize**: Textarea grows as you type (height and width)
- **Dynamic handles**: Parses `{{variableName}}` and creates input handles

Example:
```
Hello {{name}}!
Your role is {{role}}.
```
Creates two input handles: `name` and `role`.

### 4) Backend Integration
- **Frontend**: Submit button POSTs `{nodes, edges}` to `/pipelines/parse`
- **Backend**: Returns `{num_nodes, num_edges, is_dag}`
- **DAG check**: Uses Kahn's topological sort algorithm
- Success shows an alert; errors display a toast notification

---

## How to Run

### Prerequisites
- Python 3.8+
- Node.js 16+

### Backend (FastAPI)
```bash
cd backend
pip install fastapi uvicorn
py -m uvicorn main:app --port 8000 --reload
```
Backend runs on `http://127.0.0.1:8000`

### Frontend (React)
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000` (or 3001 if 3000 is busy).

---

## Demo Pipelines to Try

### 1. Simple DAG (✓ valid)
- Drag: Input → Text → LLM → Output
- Connect them in sequence
- Submit → DAG: Yes

### 2. Cycle (✗ invalid)
- Create a loop between two nodes
- Submit → DAG: No

### 3. Text Variables
- Add a Text node
- Type: `Dear {{customer}}, order {{orderId}} ships on {{date}}.`
- Three handles appear: `customer`, `orderId`, `date`

---

## Design Notes

### Architecture Decisions
1. **BaseNode abstraction**: Reduces code duplication. Each node is declarative config + body.
2. **Zustand store**: Single source of truth for nodes/edges/selection.
3. **DAG detection**: Kahn's algorithm (indegree + queue) — O(V+E) complexity.
4. **CSS variables for theming**: Clean light/dark toggle without runtime overhead.

---

## Features Summary

| Feature | Status |
|---------|--------|
| Node abstraction (BaseNode) | ✅ |
| 5+ new node types | ✅ |
| Text node auto-resize | ✅ |
| Text node variable handles | ✅ |
| Light/dark theme | ✅ |
| Theme persistence | ✅ |
| Properties panel | ✅ |
| Status strip (live stats) | ✅ |
| Toast error notifications | ✅ |
| Backend DAG validation | ✅ |
| CORS configured | ✅ |
| Env-based API URL | ✅ |

---

## Known Limitations

1. **No persistent storage**: Pipelines reset on page refresh
2. **No undo/redo**: Would require command pattern
3. **No keyboard shortcuts**: Delete works, no copy/paste

---

## Configuration

### Environment Variables (Frontend)
```env
REACT_APP_API_BASE_URL=http://127.0.0.1:8000
```
Defaults to `http://127.0.0.1:8000` if not set.

### CORS (Backend)
Allows requests from localhost:3000, localhost:3001, and 127.0.0.1 variants.

---

## Acknowledgments

- Color palette inspired by [vectorshift.ai](https://vectorshift.ai)
- Layout reference: [docs.vectorshift.ai](https://docs.vectorshift.ai/introduction)
- Built with React Flow, Zustand, and FastAPI
