// inputNode.js

import { useMemo, useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const defaultName = useMemo(
    () => data?.inputName || id.replace('customInput-', 'input_'),
    [data?.inputName, id]
  );
  const defaultType = data?.inputType || 'Text';

  const [currName, setCurrName] = useState(defaultName);
  const [inputType, setInputType] = useState(defaultType);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, 'inputName', value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setInputType(value);
    updateNodeField(id, 'inputType', value);
  };

  return (
    <BaseNode
      title="Input"
      subtitle="Start of a pipeline"
      handles={[{ id: `${id}-value`, type: 'source', position: Position.Right }]}
    >
      <div className="vs-node__field">
        <label className="vs-label">Name</label>
        <input className="vs-input" type="text" value={currName} onChange={handleNameChange} />
      </div>

      <div className="vs-node__field">
        <label className="vs-label">Type</label>
        <select className="vs-select" value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
}
