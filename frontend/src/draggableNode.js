// draggableNode.js

export const DraggableNode = ({ type, label, layout = 'card' }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`vs-draggable vs-draggable--${type} ${layout === 'row' ? 'vs-draggable--row' : ''}`}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ cursor: 'grab' }}
        draggable
      >
          {layout === 'row' ? <span className="vs-draggable__dot" /> : null}
          <span className="vs-draggable__label">{label}</span>
      </div>
    );
  };
  