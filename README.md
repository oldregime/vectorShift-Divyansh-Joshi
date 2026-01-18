# VectorShift – Frontend Technical Assessment

This repo is my submission for the VectorShift frontend technical assessment (applied via Y Combinator).

## What I built

### 1) Node abstraction
I added a shared node wrapper so new nodes can be created mostly by describing:
- the title/subtitle
- a list of handles (inputs/outputs)
- the body content

The shared wrapper lives in [frontend/src/nodes/BaseNode.js](frontend/src/nodes/BaseNode.js).

To demonstrate it, I added 5 extra nodes:
- Combine
- Condition
- HTTP
- JSON Parse
- Memory

### 2) Styling
I built a light + dark theme (toggle in the top-right) and kept the color accents in the same purple/cyan family as VectorShift.

I pulled the general color direction from the public vectorshift.ai site and used https://docs.vectorshift.ai/introduction as a reference point for the layout feel (docs-style sidebar + clean surfaces), then tweaked values so the graph canvas and nodes stay readable.

### 3) Text node logic
The Text node now:
- auto-resizes as you type (so longer text stays visible)
- detects variables in the form `{{ someVar }}`
- creates a left-side input handle for each unique variable

Example:

```
Hello {{name}}
Your role is {{role}}
```

…will create two input handles (`name`, `role`) on the left.

### 4) Backend integration
Clicking “Submit pipeline” posts the current `nodes` and `edges` to the backend.
The backend responds with:

```
{ "num_nodes": int, "num_edges": int, "is_dag": bool }
```

The frontend shows an alert with those values.

## How to run

### Backend (FastAPI)
From `backend/`:

```bash
uvicorn main:app --reload
```

Backend runs on `http://localhost:8000`.

### Frontend (React)
From `frontend/`:

```bash
npm i
npm start
```

Frontend runs on `http://localhost:3000`.

If port 3000 is busy, CRA may start on 3001 — submit still works.

## Submit troubleshooting
The frontend uses a relative request (`/pipelines/parse`) and a CRA `proxy` to reach the backend by default.
If you’re not using the dev server proxy, set `REACT_APP_API_BASE_URL` (example: `http://127.0.0.1:8000`).

## Notes
- DAG check uses a standard topological-sort style approach.
- CORS is enabled for the React dev server (localhost:3000).
