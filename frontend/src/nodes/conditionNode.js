import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      subtitle="Route based on a boolean"
      handles={[
        { id: `${id}-in`, type: 'target', position: Position.Left },
        { id: `${id}-true`, type: 'source', position: Position.Right, top: '35%' },
        { id: `${id}-false`, type: 'source', position: Position.Right, top: '70%' },
      ]}
    >
      <div className="vs-node__hint">
        Sends input down either the “true” or “false” path.
      </div>
    </BaseNode>
  );
};
