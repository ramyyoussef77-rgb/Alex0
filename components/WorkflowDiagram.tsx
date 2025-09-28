
import React, { useMemo } from 'react';
import type { Workflow, NodeData } from '../types';
// Fix: Remove problematic default import of NodeCard (which is actually Sidebar)
// and only import the constants we need.
import { NODE_WIDTH, NODE_HEIGHT } from './NodeCard';

interface WorkflowDiagramProps {
  workflow: Workflow;
  selectedNode: NodeData | null;
  onNodeSelect: (node: NodeData) => void;
}

const WorkflowDiagram: React.FC<WorkflowDiagramProps> = ({ workflow, selectedNode, onNodeSelect }) => {
  const nodeMapByName = useMemo(() => {
    return new Map(workflow.nodes.map(node => [node.name, node]));
  }, [workflow.nodes]);

  const canvasDimensions = useMemo(() => {
    let maxX = 0;
    let maxY = 0;
    workflow.nodes.forEach(node => {
      if (node.position[0] > maxX) maxX = node.position[0];
      if (node.position[1] > maxY) maxY = node.position[1];
    });
    return { width: maxX + NODE_WIDTH + 50, height: maxY + NODE_HEIGHT + 50 };
  }, [workflow.nodes]);

  return (
    <div className="relative flex-grow h-full overflow-auto bg-gray-900 p-8" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, #374151 1px, transparent 0)',
        backgroundSize: '2rem 2rem'
    }}>
      <div className="relative" style={{ width: canvasDimensions.width, height: canvasDimensions.height }}>
        <svg className="absolute top-0 left-0 w-full h-full overflow-visible" >
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="0"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
            </marker>
          </defs>
          {Object.entries(workflow.connections).map(([sourceName, connectionData]) => {
            const sourceNode = nodeMapByName.get(sourceName);
            if (!sourceNode) return null;

            return connectionData.main.flat().map((target, index) => {
              const targetNode = nodeMapByName.get(target.node);
              if (!targetNode) return null;

              const startX = sourceNode.position[0] + NODE_WIDTH;
              const startY = sourceNode.position[1] + NODE_HEIGHT / 2;
              const endX = targetNode.position[0];
              const endY = targetNode.position[1] + NODE_HEIGHT / 2;
              
              const controlX1 = startX + 60;
              const controlX2 = endX - 60;

              const pathD = `M ${startX} ${startY} C ${controlX1} ${startY}, ${controlX2} ${endY}, ${endX - 8} ${endY}`;

              return (
                 <path
                  key={`${sourceName}-${target.node}-${index}`}
                  d={pathD}
                  stroke="#6b7280"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead)"
                />
              );
            });
          })}
        </svg>

        {/* Fix: Replace usage of NodeCard with a styled div to represent a node, 
            as the original NodeCard component is missing and the imported component is a Sidebar. */}
        {workflow.nodes.map(node => (
          <div
            key={node.id}
            onClick={() => onNodeSelect(node)}
            style={{
                position: 'absolute',
                left: node.position[0],
                top: node.position[1],
                width: NODE_WIDTH,
                minHeight: NODE_HEIGHT,
                padding: '1rem',
                borderRadius: '0.375rem',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease-in-out',
                backgroundColor: '#1f2937',
                border: `2px solid ${selectedNode?.id === node.id ? '#0ea5e9' : '#4b5563'}`,
            }}
          >
              <div style={{ fontWeight: 'bold', color: 'white' }}>{node.name}</div>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>{node.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkflowDiagram;
