import React from "react";
import { Handle, Position } from "reactflow";

export default function EndNode({ data }) {
  return (
    <div style={{ padding: 8, borderRadius: 6, border: "1px solid #ef4444", background: "#fff1f2" }}>
      <strong>End</strong>
      <div>{data?.endMessage || "End"}</div>

      {/* Only receives connections */}
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
