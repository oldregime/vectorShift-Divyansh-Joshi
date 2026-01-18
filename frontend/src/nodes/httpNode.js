import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const HttpNode = ({ id }) => {
  return (
    <BaseNode
      title="HTTP"
      subtitle="Fetch data from an API"
      handles={[
        { id: `${id}-url`, type: 'target', position: Position.Left },
        { id: `${id}-headers`, type: 'target', position: Position.Left },
        { id: `${id}-response`, type: 'source', position: Position.Right },
      ]}
    >
      <div className="vs-node__hint">Mock node: URL + headers → response.</div>
    </BaseNode>
  );
};
