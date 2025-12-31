import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';

export default function MindMapNode({ id, data }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{ position: 'relative' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* The Actual Bubble */}
      <div style={{
        padding: '15px 25px',
        borderRadius: '50px',
        background: '#fff',
        border: '2px solid #7e57c2',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        minWidth: '120px',
        textAlign: 'center',
      }}>
        <input
          className="nodrag nowheel"
          value={data.label}
          onChange={(evt) => data.onChange(id, evt.target.value)}
          style={{ border: 'none', outline: 'none', textAlign: 'center', width: '100%' }}
        />
      </div>

      {/* The Summary Tooltip */}
      {isHovered && data.summary && (
        <div style={{
          position: 'absolute',
          top: '-60px', // Positioned above the node
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#333',
          color: '#fff',
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '12px',
          whiteSpace: 'nowrap',
          zIndex: 1000,
          pointerEvents: 'none', // Prevents tooltip from flickering
        }}>
          {data.summary}
          {/* Small arrow below tooltip */}
          <div style={{
            position: 'absolute',
            bottom: '-5px',
            left: '50%',
            marginLeft: '-5px',
            borderWidth: '5px 5px 0',
            borderStyle: 'solid',
            borderColor: '#333 transparent transparent'
          }} />
        </div>
      )}

      <Handle type="target" position={Position.Top} style={{ background: '#7e57c2' }} />
      <Handle type="source" position={Position.Bottom} style={{ background: '#7e57c2' }} />
    </div>
  );
}