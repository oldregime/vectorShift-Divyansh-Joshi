import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const CombineNode = ({ id }) => {
  return (
    <BaseNode
      title="Combine"
      subtitle="Merge two inputs into one"
      handles={[
        { id: `${id}-a`, type: 'target', position: Position.Left },
        { id: `${id}-b`, type: 'target', position: Position.Left },
        { id: `${id}-out`, type: 'source', position: Position.Right },
      ]}
    >
      <div className="vs-node__hint">
        Useful for joining streams or concatenating text.
      </div>
    </BaseNode>
  );
};
