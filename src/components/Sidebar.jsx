import "./sidebar.css";

const nodeTypes = [
  { type: "start", label: "Start Node" },
  { type: "task", label: "Task Node" },
  { type: "approval", label: "Approval Node" },
  { type: "automated", label: "Automated Step" },
  { type: "end", label: "End Node" },
];

export default function Sidebar() {
  const handleDragStart = (e, type) => {
    e.dataTransfer.setData("application/reactflow", type);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="sidebar">
      <h3>Node Types</h3>

      {nodeTypes.map((n) => (
        <div
          key={n.type}
          className="draggable"
          draggable
          onDragStart={(e) => handleDragStart(e, n.type)}
        >
          {n.label}
        </div>
      ))}
    </div>
  );
}
