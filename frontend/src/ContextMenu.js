// ContextMenu.js
// Right-click context menu for nodes

import { useCallback, useEffect } from 'react';

export const ContextMenu = ({
  id,
  top,
  left,
  nodeType,
  onClose,
  onDelete,
  onDuplicate,
  onCopy,
  onSelect,
  onDisconnect,
  onBringToFront,
  onSendToBack,
  onCenterView,
  hasConnections,
}) => {
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => onClose();
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [onClose]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleAction = useCallback((action) => (e) => {
    e.stopPropagation();
    if (action) action();
    onClose();
  }, [onClose]);

  return (
    <div
      className="vs-context-menu"
      style={{ top, left }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="vs-context-menu__header">
        <span className="vs-context-menu__node-type">{nodeType || 'Node'}</span>
        <span className="vs-context-menu__node-id">{id}</span>
      </div>
      
      <div className="vs-context-menu__divider" />

      <div className="vs-context-menu__group-label">Edit</div>
      
      <button className="vs-context-menu__item" onClick={handleAction(onDuplicate)}>
        <span className="vs-context-menu__icon">📋</span>
        <span>Duplicate</span>
        <span className="vs-context-menu__shortcut">Ctrl+D</span>
      </button>
      
      <button className="vs-context-menu__item" onClick={handleAction(onCopy)}>
        <span className="vs-context-menu__icon">📄</span>
        <span>Copy</span>
        <span className="vs-context-menu__shortcut">Ctrl+C</span>
      </button>

      <button className="vs-context-menu__item" onClick={handleAction(onSelect)}>
        <span className="vs-context-menu__icon">✓</span>
        <span>Select</span>
      </button>
      
      <div className="vs-context-menu__divider" />

      <div className="vs-context-menu__group-label">Arrange</div>

      <button className="vs-context-menu__item" onClick={handleAction(onBringToFront)}>
        <span className="vs-context-menu__icon">⬆️</span>
        <span>Bring to Front</span>
      </button>

      <button className="vs-context-menu__item" onClick={handleAction(onSendToBack)}>
        <span className="vs-context-menu__icon">⬇️</span>
        <span>Send to Back</span>
      </button>

      <button className="vs-context-menu__item" onClick={handleAction(onCenterView)}>
        <span className="vs-context-menu__icon">🎯</span>
        <span>Center View</span>
      </button>

      <div className="vs-context-menu__divider" />

      <div className="vs-context-menu__group-label">Connections</div>

      <button 
        className="vs-context-menu__item" 
        onClick={handleAction(onDisconnect)}
        disabled={!hasConnections}
      >
        <span className="vs-context-menu__icon">🔌</span>
        <span>Disconnect All</span>
        {!hasConnections && <span className="vs-context-menu__hint">No edges</span>}
      </button>

      <div className="vs-context-menu__divider" />
      
      <button className="vs-context-menu__item vs-context-menu__item--danger" onClick={handleAction(onDelete)}>
        <span className="vs-context-menu__icon">🗑️</span>
        <span>Delete</span>
        <span className="vs-context-menu__shortcut">Del</span>
      </button>
    </div>
  );
};
