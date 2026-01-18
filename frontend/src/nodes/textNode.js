// textNode.js

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

const VAR_REGEX = /\{\{\s*([A-Za-z_$][\w$]*)\s*\}\}/g;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const extractVariables = (text) => {
  const vars = new Set();
  let match;
  while ((match = VAR_REGEX.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return Array.from(vars);
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const variables = useMemo(() => extractVariables(currText), [currText]);
  const width = useMemo(() => {
    const longestLine = currText
      .split('\n')
      .reduce((maxLen, line) => Math.max(maxLen, line.length), 0);

    // Simple heuristic: chars → px (keeps UI snappy without canvas measuring)
    return clamp(220 + longestLine * 7, 220, 520);
  }, [currText]);

  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    // autoresize height to fit content
    el.style.height = '0px';
    const next = clamp(el.scrollHeight, 54, 220);
    el.style.height = `${next}px`;
  }, [currText, width]);

  const handleTextChange = (e) => {
    const value = e.target.value;
    setCurrText(value);
    updateNodeField(id, 'text', value);
  };

  return (
    <BaseNode
      title="Text"
      subtitle="Use {{variable}} to add inputs"
      width={width}
      handles={[
        ...variables.map((v) => ({
          id: `${id}-var-${v}`,
          type: 'target',
          position: Position.Left,
        })),
        { id: `${id}-output`, type: 'source', position: Position.Right },
      ]}
    >
      <textarea
        ref={textareaRef}
        className="vs-textarea"
        value={currText}
        onChange={handleTextChange}
        placeholder="Type here… e.g. Hello {{name}}"
      />

      {variables.length ? (
        <div className="vs-node__chips">
          {variables.map((v) => (
            <span key={v} className="vs-chip">
              {v}
            </span>
          ))}
        </div>
      ) : (
        <div className="vs-node__hint">No variables detected yet.</div>
      )}
    </BaseNode>
  );
}
