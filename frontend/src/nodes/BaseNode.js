import { Handle, Position } from 'reactflow';

const DEFAULT_HANDLE_SIZE = 10;

const normalizeHandles = (handles) => {
  const safeHandles = Array.isArray(handles) ? handles : [];

  const leftHandles = safeHandles.filter((h) => h.position === Position.Left);
  const rightHandles = safeHandles.filter((h) => h.position === Position.Right);

  const withTop = (group) => {
    const n = group.length;
    return group.map((h, idx) => {
      const top = h.top ?? `${((idx + 1) * 100) / (n + 1)}%`;
      return { ...h, top };
    });
  };

  const other = safeHandles.filter(
    (h) => h.position !== Position.Left && h.position !== Position.Right
  );

  return [...withTop(leftHandles), ...withTop(rightHandles), ...other];
};

export const BaseNode = ({ title, subtitle, handles, children, width }) => {
  const normalizedHandles = normalizeHandles(handles);

  return (
    <div className="vs-node" style={width ? { width } : undefined}>
      {normalizedHandles.map((h) => (
        <Handle
          key={h.id}
          id={h.id}
          type={h.type}
          position={h.position}
          style={{
            top: h.top,
            width: h.size ?? DEFAULT_HANDLE_SIZE,
            height: h.size ?? DEFAULT_HANDLE_SIZE,
          }}
        />
      ))}

      <div className="vs-node__header">
        <div className="vs-node__titleRow">
          <div className="vs-node__title">{title}</div>
        </div>
        {subtitle ? <div className="vs-node__subtitle">{subtitle}</div> : null}
      </div>

      <div className="vs-node__body">{children}</div>
    </div>
  );
};
