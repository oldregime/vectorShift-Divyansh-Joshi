// StatusStrip.js
// Shows live pipeline stats: node count, edge count, and DAG status

import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { useMemo } from 'react';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

// Simple DAG check (Kahn's algorithm)
const checkIsDAG = (nodes, edges) => {
  if (nodes.length === 0) return true;

  const nodeIds = new Set(nodes.map((n) => n.id));
  const indegree = {};
  const adjacency = {};

  nodeIds.forEach((id) => {
    indegree[id] = 0;
    adjacency[id] = [];
  });

  edges.forEach((e) => {
    if (nodeIds.has(e.source) && nodeIds.has(e.target)) {
      adjacency[e.source].push(e.target);
      indegree[e.target] = (indegree[e.target] || 0) + 1;
    }
  });

  const queue = Object.keys(indegree).filter((id) => indegree[id] === 0);
  let visited = 0;

  while (queue.length > 0) {
    const n = queue.shift();
    visited++;
    (adjacency[n] || []).forEach((m) => {
      indegree[m]--;
      if (indegree[m] === 0) queue.push(m);
    });
  }

  return visited === nodeIds.size;
};

export const StatusStrip = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const isDAG = useMemo(() => checkIsDAG(nodes, edges), [nodes, edges]);

  return (
    <div className="vs-status">
      <span className="vs-status__item">
        <span className="vs-status__label">Nodes</span>
        <span className="vs-status__value">{nodes.length}</span>
      </span>
      <span className="vs-status__divider">•</span>
      <span className="vs-status__item">
        <span className="vs-status__label">Edges</span>
        <span className="vs-status__value">{edges.length}</span>
      </span>
      <span className="vs-status__divider">•</span>
      <span className="vs-status__item">
        <span className="vs-status__label">DAG</span>
        <span className={`vs-status__value vs-status__value--${isDAG ? 'ok' : 'warn'}`}>
          {isDAG ? '✓' : '✗'}
        </span>
      </span>
    </div>
  );
};
