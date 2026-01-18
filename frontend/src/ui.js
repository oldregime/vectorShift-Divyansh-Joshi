// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { ContextMenu } from './ContextMenu';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { CombineNode } from './nodes/combineNode';
import { ConditionNode } from './nodes/conditionNode';
import { HttpNode } from './nodes/httpNode';
import { JsonNode } from './nodes/jsonNode';
import { MemoryNode } from './nodes/memoryNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  combine: CombineNode,
  condition: ConditionNode,
  http: HttpNode,
  json: JsonNode,
  memory: MemoryNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  setSelectedNodeId: state.setSelectedNodeId,
  deleteNode: state.deleteNode,
  duplicateNode: state.duplicateNode,
});

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [contextMenu, setContextMenu] = useState(null);
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect,
      setSelectedNodeId,
      deleteNode,
      duplicateNode
    } = useStore(selector, shallow);

    const onSelectionChange = useCallback(({ nodes: selectedNodes }) => {
      if (selectedNodes.length === 1) {
        setSelectedNodeId(selectedNodes[0].id);
      } else if (selectedNodes.length === 0) {
        setSelectedNodeId(null);
      }
    }, [setSelectedNodeId]);

    const onNodeContextMenu = useCallback((event, node) => {
      event.preventDefault();
      setContextMenu({
        id: node.id,
        type: node.type,
        top: event.clientY,
        left: event.clientX,
      });
    }, []);

    const onPaneClick = useCallback(() => {
      setContextMenu(null);
    }, []);

    const handleCopyNode = useCallback(() => {
      const node = nodes.find((n) => n.id === contextMenu?.id);
      if (node) {
        navigator.clipboard.writeText(JSON.stringify(node));
      }
    }, [nodes, contextMenu?.id]);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <>
      <div ref={reactFlowWrapper} className="vs-flow">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                onSelectionChange={onSelectionChange}
                onNodeContextMenu={onNodeContextMenu}
                onPaneClick={onPaneClick}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
            >
                <Background color="#aaa" gap={gridSize} />
                <Controls />
                <MiniMap />
            </ReactFlow>
            
            {contextMenu && (
              <ContextMenu
                id={contextMenu.id}
                top={contextMenu.top}
                left={contextMenu.left}
                nodeType={contextMenu.type}
                onClose={() => setContextMenu(null)}
                onDelete={() => deleteNode(contextMenu.id)}
                onDuplicate={() => duplicateNode(contextMenu.id)}
                onCopy={handleCopyNode}
              />
            )}
        </div>
        </>
    )
}
