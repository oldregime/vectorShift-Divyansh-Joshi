// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {

  return (
    <BaseNode
      title="LLM"
      subtitle="System + prompt → response"
      handles={[
        { id: `${id}-system`, type: 'target', position: Position.Left, top: '35%' },
        { id: `${id}-prompt`, type: 'target', position: Position.Left, top: '70%' },
        { id: `${id}-response`, type: 'source', position: Position.Right },
      ]}
    >
      <div className="vs-node__hint">
        Drop in a provider/model later — this is a placeholder.
      </div>
    </BaseNode>
  );
}
