import React from "react";
import { Handle, Position } from "reactflow";

export default function TaskNode({ data }) {
  return (
    <div style={{ padding: 8, borderRadius: 6, border: "1px solid #6ee7b7", background: "#f0fdf4" }}>
      <strong>Task</strong>
      <div style={{ fontSize: 12 }}>{data?.title}</div>

      {/* Input + Output */}
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
