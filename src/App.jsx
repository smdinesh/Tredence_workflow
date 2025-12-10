import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import WorkflowCanvas from "./components/WorkflowCanvas";
import NodeFormPanel from "./components/NodeFormPanel";

export default function App() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div className="app-container">
      
      {/* LEFT: Sidebar */}
      <Sidebar />

      {/* CENTER: Canvas */}
      <WorkflowCanvas onNodeSelect={setSelectedNode} />

      {/* RIGHT: Node Editor */}
      {selectedNode ? (
        <NodeFormPanel
          selectedNode={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      ) : (
        <div className="node-panel">Select a node to edit</div>
      )}

    </div>
  );
}
