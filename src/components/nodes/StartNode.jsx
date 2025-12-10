// src/components/nodes/StartNode.jsx
import React from "react";
import { Handle, Position } from "reactflow";

export default function StartNode({ data }) {
  return (
    <div style={{ padding: 8, borderRadius: 6, border: "1px solid #3b82f6", background: "#eff6ff" }}>
      <div style={{ fontWeight: 700 }}>Start</div>
      <div style={{ fontSize: 12 }}>{data?.title || "Start node"}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
