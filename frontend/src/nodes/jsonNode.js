import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const JsonNode = ({ id }) => {
  return (
    <BaseNode
      title="JSON Parse"
      subtitle="Parse JSON into an object"
      handles={[
        { id: `${id}-text`, type: 'target', position: Position.Left },
        { id: `${id}-obj`, type: 'source', position: Position.Right },
      ]}
    >
      <div className="vs-node__hint">Handy for turning text into structured data.</div>
    </BaseNode>
  );
};
