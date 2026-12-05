import type { Architecture } from "@/lib/content/schema";

function safeId(value: string) {
  return value.replace(/[^a-zA-Z0-9_]/g, "_");
}

function safeLabel(value: string) {
  return value.replace(/"/g, "'");
}

export function architectureToMermaid(architecture: Architecture) {
  const lines: string[] = ["flowchart LR"];
  const nodeIds = new Map<string, string>();

  for (const node of architecture.nodes) {
    nodeIds.set(node.id, safeId(node.id));
  }

  for (const layer of architecture.layers) {
    const nodes = architecture.nodes.filter((node) => node.layer === layer.id);
    if (!nodes.length) continue;

    lines.push(`  subgraph ${safeId(layer.id)}["${safeLabel(layer.label)}"]`);
    lines.push("    direction TB");
    for (const node of nodes) {
      lines.push(
        `    ${nodeIds.get(node.id)}["${safeLabel(node.label)}"]`,
      );
    }
    lines.push("  end");
  }

  for (const edge of architecture.edges) {
    const from = nodeIds.get(edge.from);
    const to = nodeIds.get(edge.to);
    if (!from || !to) continue;
    lines.push(
      edge.label
        ? `  ${from} -->|${safeLabel(edge.label)}| ${to}`
        : `  ${from} --> ${to}`,
    );
  }

  return lines.join("\n");
}

export function architectureNotes(architecture: Architecture) {
  const layerNames = new Map(
    architecture.layers.map((layer) => [layer.id, layer.label]),
  );

  return architecture.nodes.map((node) => {
    const layer = layerNames.get(node.layer);
    return `${node.label}${layer ? ` (${layer})` : ""}: ${node.description}`;
  });
}
