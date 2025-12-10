import React from "react";
import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data }) {
  return (
    <div style={{ padding: 8, borderRadius: 6, border: "1px solid #f59e0b", background: "#fff7ed" }}>
      <strong>Approval</strong>
      <div style={{ fontSize: 12 }}>{data?.title}</div>
      <div style={{ fontSize: 11 }}>{data?.approverRole}</div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
