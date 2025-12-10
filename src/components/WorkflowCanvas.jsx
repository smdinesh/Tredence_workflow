import React, { useCallback, useRef, useState } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MarkerType,
  useNodesState,
  useEdgesState,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";

import StartNode from "./nodes/StartNode";
import TaskNode from "./nodes/TaskNode";
import ApprovalNode from "./nodes/ApprovalNode";
import AutomatedNode from "./nodes/AutomatedNode";
import EndNode from "./nodes/EndNode";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

let id = 1;
const getId = (type) => `${type}_${id++}`;

export default function WorkflowCanvas({ onNodeSelect }) {
  const wrapperRef = useRef(null);
  const [history, setHistory] = useState([]);
const [redoStack, setRedoStack] = useState([]);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [rfInstance, setRfInstance] = useState(null);

  const onConnect = useCallback((params) => {
    setEdges((eds) =>
      addEdge(
        { ...params, markerEnd: { type: MarkerType.Arrow } },
        eds
      )
    );
  }, []);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const bounds = wrapperRef.current.getBoundingClientRect();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = rfInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      setNodes((nds) =>
        nds.concat({
          id: getId(type),
          type,
          position,
          data: { title: `${type} node` },
        })
      );
    },
    [rfInstance]
  );

  const onNodeClick = useCallback(
    (e, node) => {
      e.preventDefault();
      e.stopPropagation();
      onNodeSelect(node);
    },
    [onNodeSelect]
  );

  return (
    <div className="canvas-wrapper" ref={wrapperRef}>
      <style>
        {`.react-flow__renderer a { pointer-events: none; }`}
      </style>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onNodeClick={onNodeClick}
        onInit={setRfInstance}
        fitView
      >
        <Background variant="dots" gap={12} size={1} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
