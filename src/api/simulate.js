export async function simulateWorkflow(workflow) {
  await new Promise((r) => setTimeout(r, 300));
  return [
    "Simulation started",
    ...workflow.nodes.map((n) => `Node executed: ${n.type} (${n.id})`),
    "Simulation finished",
  ];
}
