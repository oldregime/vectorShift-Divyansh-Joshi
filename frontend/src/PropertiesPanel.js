// PropertiesPanel.js
// Shows selected node info and editable fields

import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  updateNodeField: state.updateNodeField,
  deleteNode: state.deleteNode,
  duplicateNode: state.duplicateNode,
});

export const PropertiesPanel = ({ selectedNodeId }) => {
  const { nodes, updateNodeField, deleteNode, duplicateNode } = useStore(selector, shallow);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="vs-properties">
        <div className="vs-properties__empty">
          <span className="vs-properties__icon">📋</span>
          <p>Select a node to view its properties</p>
        </div>
      </div>
    );
  }

  const { id, type, data } = selectedNode;

  const handleFieldChange = (field, value) => {
    updateNodeField(id, field, value);
  };

  // Render editable fields based on node type
  const renderFields = () => {
    const fields = [];

    if (data?.inputName !== undefined || type === 'customInput') {
      fields.push(
        <div key="inputName" className="vs-properties__field">
          <label className="vs-label">Name</label>
          <input
            className="vs-input"
            type="text"
            value={data?.inputName || ''}
            onChange={(e) => handleFieldChange('inputName', e.target.value)}
          />
        </div>
      );
    }

    if (data?.outputName !== undefined || type === 'customOutput') {
      fields.push(
        <div key="outputName" className="vs-properties__field">
          <label className="vs-label">Name</label>
          <input
            className="vs-input"
            type="text"
            value={data?.outputName || ''}
            onChange={(e) => handleFieldChange('outputName', e.target.value)}
          />
        </div>
      );
    }

    if (data?.inputType !== undefined || data?.outputType !== undefined) {
      const typeField = data?.inputType !== undefined ? 'inputType' : 'outputType';
      fields.push(
        <div key="type" className="vs-properties__field">
          <label className="vs-label">Type</label>
          <select
            className="vs-select"
            value={data?.[typeField] || 'Text'}
            onChange={(e) => handleFieldChange(typeField, e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      );
    }

    if (data?.text !== undefined || type === 'text') {
      fields.push(
        <div key="text" className="vs-properties__field">
          <label className="vs-label">Text Content</label>
          <textarea
            className="vs-textarea"
            rows={4}
            value={data?.text || ''}
            onChange={(e) => handleFieldChange('text', e.target.value)}
            placeholder="Enter text with {{variables}}..."
          />
        </div>
      );
    }

    if (fields.length === 0) {
      return <p className="vs-properties__hint">No editable fields for this node type.</p>;
    }

    return fields;
  };

  return (
    <div className="vs-properties">
      <div className="vs-properties__header">
        <h3 className="vs-properties__title">Properties</h3>
      </div>

      <div className="vs-properties__section">
        <div className="vs-properties__info">
          <div className="vs-properties__row">
            <span className="vs-label">ID</span>
            <code className="vs-properties__value">{id}</code>
          </div>
          <div className="vs-properties__row">
            <span className="vs-label">Type</span>
            <span className="vs-properties__badge">{type}</span>
          </div>
        </div>
      </div>

      <div className="vs-properties__section">
        <h4 className="vs-properties__subtitle">Fields</h4>
        {renderFields()}
      </div>

      <div className="vs-properties__section vs-properties__actions">
        <button
          className="vs-button vs-button--secondary"
          onClick={() => duplicateNode(id)}
          title="Duplicate node"
        >
          📋 Duplicate
        </button>
        <button
          className="vs-button vs-button--danger"
          onClick={() => deleteNode(id)}
          title="Delete node"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};
