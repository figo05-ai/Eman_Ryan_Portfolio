"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { List, Network } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import type { Architecture } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

type PositionedNode = {
  id: string;
  label: string;
  layer: string;
  description: string;
  meta?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  layerIndex: number;
};

const DIAGRAM_WIDTH = 980;
const MARGIN_X = 34;
const LAYER_WIDTH = 160;
const NODE_WIDTH = 146;
const NODE_HEIGHT = 54;
const NODE_GAP = 18;
const HEADER_Y = 42;
const NODES_TOP = 84;

function splitLabel(label: string, maxLength = 19) {
  if (label.length <= maxLength) return [label];

  const words = label.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function edgePath(
  source: { x: number; y: number; width: number; height: number },
  target: { x: number; y: number; width: number; height: number },
) {
  const sourceCenter = source.x + source.width / 2;
  const targetCenter = target.x + target.width / 2;
  const leftToRight = sourceCenter <= targetCenter;

  const startX = leftToRight ? source.x + source.width : source.x;
  const startY = source.y + source.height / 2;
  const endX = leftToRight ? target.x : target.x + target.width;
  const endY = target.y + target.height / 2;
  const curve = Math.max(36, Math.abs(endX - startX) * 0.42);
  const direction = leftToRight ? 1 : -1;

  return `M ${startX} ${startY} C ${startX + curve * direction} ${startY}, ${endX - curve * direction} ${endY}, ${endX} ${endY}`;
}

export function ArchitectureDiagram({
  architecture,
  projectTitle,
  idPrefix = "architecture",
}: {
  architecture: Architecture;
  projectTitle: string;
  idPrefix?: string;
}) {
  const descriptionId = `${idPrefix}-architecture-description`;
  const figureRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(
    architecture.nodes[0]?.id ?? "",
  );
  const [view, setView] = useState<"diagram" | "list">("diagram");
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      // Synchronizing with a browser media query is a legitimate effect.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDrawn(true);
      return;
    }

    const element = figureRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setDrawn(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      // Choosing the readable default view after mount avoids a hydration mismatch.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setView("list");
    }
  }, []);

  const layerCount = architecture.layers.length;
  const gap =
    layerCount > 1
      ? (DIAGRAM_WIDTH -
          MARGIN_X * 2 -
          layerCount * LAYER_WIDTH) /
        (layerCount - 1)
      : 0;

  const positionedNodes = useMemo<PositionedNode[]>(() => {
    const nodesPerLayer = new Map<string, number>();

    return architecture.nodes.map((node) => {
      const layerIndex = architecture.layers.findIndex(
        (layer) => layer.id === node.layer,
      );
      const safeLayerIndex = Math.max(0, layerIndex);
      const indexInLayer = nodesPerLayer.get(node.layer) ?? 0;
      nodesPerLayer.set(node.layer, indexInLayer + 1);

      return {
        ...node,
        x: MARGIN_X + safeLayerIndex * (LAYER_WIDTH + gap),
        y: NODES_TOP + indexInLayer * (NODE_HEIGHT + NODE_GAP),
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        layerIndex: safeLayerIndex,
      };
    });
  }, [architecture.layers, architecture.nodes, gap]);

  const nodeMap = useMemo(
    () => new Map(positionedNodes.map((node) => [node.id, node])),
    [positionedNodes],
  );

  const selectedNode = nodeMap.get(selectedId) ?? positionedNodes[0];
  const selectedLayer = architecture.layers.find(
    (layer) => layer.id === selectedNode?.layer,
  );

  const maxNodesInLayer = architecture.layers.reduce((max, layer) => {
    const count = architecture.nodes.filter(
      (node) => node.layer === layer.id,
    ).length;
    return Math.max(max, count);
  }, 0);

  const diagramHeight = Math.max(
    360,
    NODES_TOP + maxNodesInLayer * (NODE_HEIGHT + NODE_GAP) + 42,
  );

  function handleNodeKeyDown(
    event: KeyboardEvent<SVGGElement>,
    id: string,
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedId(id);
    }
  }

  return (
    <figure
      ref={figureRef}
      className="min-w-0 rounded-[30px] border border-mist bg-white/65 p-4 shadow-soft backdrop-blur-sm md:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Chip tone={architecture.kind === "evidence" ? "iris" : "neutral"}>
            {architecture.kind === "evidence"
              ? "Deployment view"
              : "Logical view"}
          </Chip>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate">
            {architecture.caption}
          </p>
        </div>

        <div
          className="inline-flex rounded-full border border-mist bg-white/70 p-1"
          role="group"
          aria-label="Architecture view"
        >
          <button
            type="button"
            aria-pressed={view === "diagram"}
            onClick={() => setView("diagram")}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
              view === "diagram"
                ? "bg-brand text-white"
                : "text-slate hover:text-ink",
            )}
          >
            <Network className="size-3.5" aria-hidden="true" />
            Diagram
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
              view === "list"
                ? "bg-brand text-white"
                : "text-slate hover:text-ink",
            )}
          >
            <List className="size-3.5" aria-hidden="true" />
            List
          </button>
        </div>
      </div>

      {view === "diagram" ? (
        <div className="mt-6 min-w-0 overflow-x-auto pb-2">
          <p className="mb-3 text-[0.68rem] text-slate lg:hidden">
            Scroll horizontally to explore the diagram, or switch to list view.
          </p>
          <svg
            viewBox={`0 0 ${DIAGRAM_WIDTH} ${diagramHeight}`}
            className="min-w-[760px]"
            role="group"
            aria-label={`Architecture of ${projectTitle}`}
            aria-describedby={descriptionId}
          >
            <desc id={descriptionId}>
              An interactive architecture diagram. Select any node to read its
              role. A text list view contains the same information.
            </desc>

            {architecture.layers.map((layer, index) => {
              const x = MARGIN_X + index * (LAYER_WIDTH + gap);
              return (
                <g key={layer.id}>
                  <text
                    x={x + NODE_WIDTH / 2}
                    y={HEADER_Y}
                    textAnchor="middle"
                    fill="var(--color-slate)"
                    fontSize={10}
                    fontWeight={650}
                    letterSpacing={1.4}
                    fontFamily="var(--font-sans)"
                  >
                    {layer.label.toUpperCase()}
                  </text>
                  <path
                    d={`M ${x} 56 H ${x + NODE_WIDTH}`}
                    stroke="var(--color-mist)"
                    strokeWidth={1}
                  />
                </g>
              );
            })}

            {architecture.edges.map((edge, index) => {
              const source = nodeMap.get(edge.from);
              const target = nodeMap.get(edge.to);
              if (!source || !target) return null;

              const active =
                edge.from === selectedId || edge.to === selectedId;
              const midpointX =
                (source.x + source.width + target.x) / 2;
              const midpointY =
                (source.y + source.height / 2 + target.y + target.height / 2) /
                2;

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    d={edgePath(source, target)}
                    fill="none"
                    stroke={
                      active ? "var(--color-brand)" : "var(--color-mist)"
                    }
                    strokeWidth={active ? 2 : 1.1}
                    strokeLinecap="round"
                    style={{
                      opacity: drawn ? 1 : 0,
                      transition: `opacity 650ms var(--ease-out) ${
                        index * 70
                      }ms, stroke 180ms var(--ease-out), stroke-width 180ms var(--ease-out)`,
                    }}
                  />
                  {edge.label ? (
                    <text
                      x={midpointX}
                      y={midpointY - 6}
                      textAnchor="middle"
                      fill="var(--color-slate)"
                      fontSize={9}
                      fontFamily="var(--font-mono)"
                    >
                      {edge.label}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {positionedNodes.map((node) => {
              const selected = node.id === selectedId;
              const lines = splitLabel(node.label);
              const bar =
                node.layerIndex % 2 === 0
                  ? "var(--color-brand)"
                  : "var(--color-iris)";

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected}
                  aria-label={`${node.label}: ${node.description}`}
                  onClick={() => setSelectedId(node.id)}
                  onFocus={() => setSelectedId(node.id)}
                  onMouseEnter={() => setSelectedId(node.id)}
                  onKeyDown={(event) => handleNodeKeyDown(event, node.id)}
                  className="cursor-pointer focus-visible:outline-none"
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.width}
                    height={node.height}
                    rx={13}
                    fill={
                      selected ? "var(--color-brand)" : "var(--color-surface)"
                    }
                    stroke={
                      selected ? "var(--color-brand)" : "var(--color-mist)"
                    }
                    strokeWidth={selected ? 2 : 1.1}
                    className="transition-[fill,stroke] duration-200"
                  />
                  <rect
                    x={node.x}
                    y={node.y + 10}
                    width={4}
                    height={node.height - 20}
                    rx={2}
                    fill={selected ? "var(--color-coral)" : bar}
                    opacity={selected ? 1 : 0.65}
                  />
                  <text
                    x={node.x + node.width / 2 + 2}
                    y={
                      node.y + node.height / 2 + (lines.length > 1 ? -5 : 4)
                    }
                    textAnchor="middle"
                    fill={selected ? "#ffffff" : "var(--color-ink)"}
                    fontSize={12.5}
                    fontWeight={600}
                    fontFamily="var(--font-sans)"
                  >
                    {lines.map((line, lineIndex) => (
                      <tspan
                        key={line}
                        x={node.x + node.width / 2 + 2}
                        dy={lineIndex === 0 ? 0 : 13}
                      >
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {architecture.layers.map((layer) => (
            <div key={layer.id}>
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate">
                {layer.label}
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {architecture.nodes
                  .filter((node) => node.layer === layer.id)
                  .map((node) => {
                    const selected = node.id === selectedId;
                    return (
                      <li key={node.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          aria-pressed={selected}
                          className={cn(
                            "min-h-11 w-full rounded-xl border px-3.5 py-3 text-left transition-colors",
                            selected
                              ? "border-brand bg-brand text-white"
                              : "border-mist bg-white/70 text-ink hover:border-brand/30",
                          )}
                        >
                          <span className="block text-sm font-semibold">
                            {node.label}
                          </span>
                          {node.meta ? (
                            <span
                              className={cn(
                                "mt-1 block text-[0.7rem]",
                                selected ? "text-white/85" : "text-slate",
                              )}
                            >
                              {node.meta}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {selectedNode ? (
        <div
          className="mt-5 rounded-2xl border border-mist bg-ivory/75 p-4"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
              {selectedNode.label}
            </p>
            <span className="text-[0.65rem] text-slate">
              {selectedLayer?.label}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate">
            {selectedNode.description}
          </p>
          {selectedNode.meta ? (
            <p className="mt-2 font-mono text-[0.7rem] text-brand">
              {selectedNode.meta}
            </p>
          ) : null}
        </div>
      ) : null}

      <figcaption className="mt-4 text-xs leading-5 text-slate">
        Select a node to inspect its role. The list view is the accessible text
        alternative.
      </figcaption>

      <div className="sr-only">
        <h3>Architecture text alternative</h3>
        <ul>
          {architecture.layers.map((layer) => (
            <li key={layer.id}>
              {layer.label}:
              <ul>
                {architecture.nodes
                  .filter((node) => node.layer === layer.id)
                  .map((node) => (
                    <li key={node.id}>
                      {node.label} — {node.description}
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
        <p>
          Connections:{" "}
          {architecture.edges
            .map((edge) => `${edge.from} to ${edge.to}`)
            .join("; ")}
          .
        </p>
      </div>
    </figure>
  );
}
