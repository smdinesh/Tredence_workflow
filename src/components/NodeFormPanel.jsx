import React, { useEffect, useState } from "react";
import { mockActions } from "../api/mockActions";
import { simulateWorkflow } from "../api/simulate";
import "./nodepanel.css";   // <<--- NEW STYLING FILE

export default function NodeFormPanel({ selectedNode, onClose }) {
  const [data, setData] = useState(null);
  const [log, setLog] = useState([]);

  useEffect(() => {
    if (selectedNode) {
      setData({
        ...selectedNode.data,
        id: selectedNode.id,
        type: selectedNode.type,
      });
    } else {
      setData(null);
    }
  }, [selectedNode]);

  if (!selectedNode || !data) {
    return <div className="node-panel empty">Select a node to edit</div>;
  }

  const update = (k, v) => setData((d) => ({ ...d, [k]: v }));

  return (
    <div className="node-panel">
      <div className="header">
        <h3 className="title">Edit {data.type}</h3>
        <button className="close-btn" type="button" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="form-section">
        {data.type === "start" && (
          <>
            <label>Title</label>
            <input
              className="text-input"
              value={data.title || ""}
              onChange={(e) => update("title", e.target.value)}
            />
          </>
        )}

        {data.type === "task" && (
          <>
            <label>Title</label>
            <input
              className="text-input"
              value={data.title || ""}
              onChange={(e) => update("title", e.target.value)}
            />

            <label>Description</label>
            <textarea
              className="text-area"
              value={data.description || ""}
              onChange={(e) => update("description", e.target.value)}
            />
          </>
        )}

        {data.type === "approval" && (
          <>
            <label>Title</label>
            <input
              className="text-input"
              value={data.title || ""}
              onChange={(e) => update("title", e.target.value)}
            />

            <label>Approver Role</label>
            <input
              className="text-input"
              value={data.approverRole || ""}
              onChange={(e) => update("approverRole", e.target.value)}
            />
          </>
        )}

        {data.type === "automated" && (
          <>
            <label>Title</label>
            <input
              className="text-input"
              value={data.title || ""}
              onChange={(e) => update("title", e.target.value)}
            />

            <label>Action</label>
            <select
              className="text-input"
              value={data.action?.id || ""}
              onChange={(e) =>
                update(
                  "action",
                  mockActions.find((a) => a.id === e.target.value)
                )
              }
            >
              <option value="">Select action</option>
              {mockActions.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </>
        )}

        {data.type === "end" && (
          <>
            <label>Message</label>
            <input
              className="text-input"
              value={data.endMessage || ""}
              onChange={(e) => update("endMessage", e.target.value)}
            />
          </>
        )}
      </div>

      <button
        className="simulate-btn"
        type="button"
        onClick={async () => {
          try {
            const result = await simulateWorkflow({
              nodes: [{ id: data.id, type: data.type, ...data }],
            });
            setLog(result);
          } catch {
            setLog(["Simulation error"]);
          }
        }}
      >
        ▶ Run Simulation
      </button>

      <div className="log-section">
        {log.map((l, i) => (
          <div key={i} className="log-item">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}
