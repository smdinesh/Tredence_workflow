import React from "react";
import { Handle, Position } from "reactflow";

export default function AutomatedNode({ data }) {
  return (
    <div style={{ padding: 8, borderRadius: 6, border: "1px solid #a78bfa", background: "#f5f3ff" }}>
      <strong>Automated</strong>
      <div>{data?.title}</div>
      <div style={{ fontSize: 11 }}>{data?.action?.label}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
