// outputNode.js

import { useMemo, useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const defaultName = useMemo(
    () => data?.outputName || id.replace('customOutput-', 'output_'),
    [data?.outputName, id]
  );
  const defaultType = data?.outputType || 'Text';

  const [currName, setCurrName] = useState(defaultName);
  const [outputType, setOutputType] = useState(defaultType);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, 'outputName', value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setOutputType(value);
    updateNodeField(id, 'outputType', value);
  };

  return (
    <BaseNode
      title="Output"
      subtitle="End of a pipeline"
      handles={[{ id: `${id}-value`, type: 'target', position: Position.Left }]}
    >
      <div className="vs-node__field">
        <label className="vs-label">Name</label>
        <input className="vs-input" type="text" value={currName} onChange={handleNameChange} />
      </div>

      <div className="vs-node__field">
        <label className="vs-label">Type</label>
        <select className="vs-select" value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </BaseNode>
  );
}
