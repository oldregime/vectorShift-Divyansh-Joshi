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
    action();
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
      
      <div className="vs-context-menu__divider" />
      
      <button className="vs-context-menu__item vs-context-menu__item--danger" onClick={handleAction(onDelete)}>
        <span className="vs-context-menu__icon">🗑️</span>
        <span>Delete</span>
        <span className="vs-context-menu__shortcut">Del</span>
      </button>
    </div>
  );
};
