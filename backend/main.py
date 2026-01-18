from collections import defaultdict, deque
from typing import Any, Dict, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


class NodeModel(BaseModel):
    id: str

    class Config:
        extra = "allow"


class EdgeModel(BaseModel):
    source: str
    target: str

    class Config:
        extra = "allow"


class PipelineModel(BaseModel):
    nodes: List[NodeModel]
    edges: List[EdgeModel]


def is_dag(node_ids: List[str], edges: List[EdgeModel]) -> bool:
    nodes_set = set(node_ids)
    for e in edges:
        nodes_set.add(e.source)
        nodes_set.add(e.target)

    adjacency: Dict[str, List[str]] = defaultdict(list)
    indegree: Dict[str, int] = {n: 0 for n in nodes_set}

    for e in edges:
        adjacency[e.source].append(e.target)
        indegree[e.target] = indegree.get(e.target, 0) + 1
        indegree.setdefault(e.source, 0)

    q = deque([n for n in nodes_set if indegree.get(n, 0) == 0])
    visited = 0

    while q:
        n = q.popleft()
        visited += 1
        for m in adjacency.get(n, []):
            indegree[m] -= 1
            if indegree[m] == 0:
                q.append(m)

    return visited == len(nodes_set)


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineModel):
    node_ids = [n.id for n in pipeline.nodes]
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag(node_ids, pipeline.edges),
    }


@app.get('/pipelines/parse')
def parse_pipeline_get():
    return {
        'detail': 'Use POST /pipelines/parse with JSON: {nodes: [...], edges: [...]}',
    }
