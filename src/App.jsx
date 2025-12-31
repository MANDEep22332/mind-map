import React, { useCallback } from 'react';
import { 
  ReactFlow, 
  useNodesState, 
  useEdgesState, 
  addEdge, 
  Panel // Import Panel for easy positioning
} from '@xyflow/react';
import MindMapNode from './MindMapNode';
import '@xyflow/react/dist/style.css';

const nodeTypes = { mindMap: MindMapNode };

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([
    { 
      id: 'root', 
      type: 'mindMap', 
      data: { label: 'topic', onChange: updateLabel, addChildNode: addChild, onDelete: deleteNode }, 
      position: { x: 250, y: 50 } 
    }
  ]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  function updateLabel(id, label) {
    setNodes((nds) => nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, label } } : n)));
  }

  function deleteNode(id) {
    if (id === 'root') return;
    setNodes((nds) => nds.filter((node) => node.id !== id));
    setEdges((eds) => eds.filter((edge) => edge.source !== id && edge.target !== id));
  }

  // Global delete for "selected" nodes
  const deleteSelected = () => {
    const selectedNodes = nodes.filter(n => n.selected);
    selectedNodes.forEach(n => deleteNode(n.id));
  };

  function addChild(parentId) {
  setNodes((nds) => {
    const parentNode = nds.find((n) => n.id === parentId);
    if (!parentNode) return nds;

    const newId = `node-${Date.now()}`;
    
    // Generate a random distance between 100 and 200 pixels
    const distance = 150; 
    // Generate a random angle (0 to 360 degrees)
    const angle = Math.random() * Math.PI * 2;

    const newNode = {
      id: newId,
      type: 'mindMap',
      data: { 
        label: 'add info', 
        summary: 'This is a detailed summary of this branch...',
        onChange: updateLabel, 
        addChildNode: addChild,
        onDelete: deleteNode 
      },
      // Calculate position using basic trigonometry
      position: { 
        x: parentNode.position.x + Math.cos(angle) * distance, 
        y: parentNode.position.y + Math.sin(angle) * distance 
      },
    };

    const newEdge = { 
      id: `e-${parentId}-${newId}`, 
      source: parentId, 
      target: newId,
      type: 'smoothstep' 
    };

    setEdges((eds) => eds.concat(newEdge));
    return nds.concat(newNode);
  });
}
  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#f0f2f5' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        {/* TOP CONTROL PANEL */}
        <Panel position="top-center" style={{ display: 'flex', gap: '10px', padding: '10px', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <button 
            onClick={() => addChild('root')} 
            style={{ padding: '8px 16px', cursor: 'pointer', background: '#7e57c2', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            add node
          </button>
          <button 
            onClick={deleteSelected} 
            style={{ padding: '8px 16px', cursor: 'pointer', background: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            Delete Selected
          </button>
        </Panel>
      </ReactFlow>
    </div>
  );
}