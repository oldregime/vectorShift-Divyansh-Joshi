import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MemoryNode = ({ id }) => {
  return (
    <BaseNode
      title="Memory"
      subtitle="Store / retrieve state"
      handles={[
        { id: `${id}-write`, type: 'target', position: Position.Left },
        { id: `${id}-read`, type: 'source', position: Position.Right },
      ]}
    >
      <div className="vs-node__hint">
        Think of this as a simple key/value cache.
      </div>
    </BaseNode>
  );
};
