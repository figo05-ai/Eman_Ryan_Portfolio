"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type Tone = "core" | "tool" | "learning";

type InfraNode = {
  id: string;
  label: string;
  description: string;
  tone: Tone;
  x: number;
  y: number;
  w: number;
  h: number;
};

type InfraEdge = {
  from: string;
  to: string;
  label?: string;
};

const nodes: InfraNode[] = [
  {
    id: "visitor",
    label: "Visitor",
    description:
      "The request starts here. Everything else exists to make this reliable.",
    tone: "core",
    x: 28,
    y: 248,
    w: 96,
    h: 46,
  },
  {
    id: "edge",
    label: "Edge",
    description:
      "DNS, TLS, and a reverse proxy. The first place a request meets the system.",
    tone: "core",
    x: 150,
    y: 248,
    w: 94,
    h: 46,
  },
  {
    id: "compute",
    label: "Compute",
    description:
      "Linux hosts, containers, and the runtime limits that decide whether a deploy survives.",
    tone: "core",
    x: 278,
    y: 248,
    w: 108,
    h: 46,
  },
  {
    id: "data",
    label: "Data",
    description:
      "MySQL, Redis, and the persistence layer. Backups are part of the design, not a later task.",
    tone: "core",
    x: 410,
    y: 248,
    w: 94,
    h: 46,
  },
  {
    id: "observe",
    label: "Observe",
    description:
      "Logs, resource checks, and the signals after a release. A deploy is not finished until you can see it.",
    tone: "core",
    x: 524,
    y: 318,
    w: 96,
    h: 46,
  },
  {
    id: "terraform",
    label: "Terraform",
    description:
      "Infrastructure as code: state, providers, and a plan you can review before it becomes real.",
    tone: "tool",
    x: 150,
    y: 118,
    w: 104,
    h: 42,
  },
  {
    id: "ansible",
    label: "Ansible",
    description:
      "Configuration automation on the learning path — not a production claim.",
    tone: "learning",
    x: 278,
    y: 88,
    w: 96,
    h: 42,
  },
  {
    id: "aws",
    label: "AWS",
    description:
      "EC2, S3, CloudFront, and ACM. Delivery and runtime in the documented projects.",
    tone: "tool",
    x: 408,
    y: 112,
    w: 84,
    h: 42,
  },
  {
    id: "azure",
    label: "Azure",
    description:
      "A learning path toward multi-cloud operations. Labeled honestly as work in progress.",
    tone: "learning",
    x: 520,
    y: 390,
    w: 84,
    h: 42,
  },
  {
    id: "docker",
    label: "Docker",
    description:
      "Images, Compose, and multi-stage builds. The artifact is part of the release contract.",
    tone: "tool",
    x: 208,
    y: 390,
    w: 92,
    h: 42,
  },
  {
    id: "actions",
    label: "Actions",
    description:
      "GitHub Actions: build, test, promote, and document the path from commit to artifact.",
    tone: "tool",
    x: 356,
    y: 390,
    w: 100,
    h: 42,
  },
];

const edges: InfraEdge[] = [
  { from: "visitor", to: "edge" },
  { from: "edge", to: "compute" },
  { from: "compute", to: "data" },
  { from: "data", to: "observe" },
  { from: "terraform", to: "compute" },
  { from: "ansible", to: "compute" },
  { from: "aws", to: "compute" },
  { from: "docker", to: "compute" },
  { from: "actions", to: "compute" },
  { from: "azure", to: "observe" },
];

const nodeMap = new Map(nodes.map((node) => [node.id, node]));

function edgePath(edge: InfraEdge) {
  const source = nodeMap.get(edge.from);
  const target = nodeMap.get(edge.to);
  if (!source || !target) return "";

  const sourceCenterX = source.x + source.w / 2;
  const targetCenterX = target.x + target.w / 2;
  const leftToRight = sourceCenterX <= targetCenterX;

  const startX = leftToRight ? source.x + source.w : source.x;
  const startY = source.y + source.h / 2;
  const endX = leftToRight ? target.x : target.x + target.w;
  const endY = target.y + target.h / 2;
  const distance = Math.abs(endX - startX);
  const curve = Math.max(38, distance * 0.46);
  const direction = leftToRight ? 1 : -1;

  return `M ${startX} ${startY} C ${startX + curve * direction} ${startY}, ${endX - curve * direction} ${endY}, ${endX} ${endY}`;
}

function isEdgeActive(edge: InfraEdge, selectedId: string) {
  return edge.from === selectedId || edge.to === selectedId;
}

export function InfrastructureMap() {
  const [selectedId, setSelectedId] = useState("compute");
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

    const timer = window.setTimeout(() => setDrawn(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedId) ?? nodes[2],
    [selectedId],
  );

  const corePath = ["visitor", "edge", "compute", "data", "observe"]
    .map((id) => nodeMap.get(id))
    .filter((node): node is InfraNode => Boolean(node));

  const toolNodes = nodes.filter((node) => node.tone !== "core");

  function handleNodeKeyDown(
    event: React.KeyboardEvent<SVGGElement>,
    id: string,
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedId(id);
    }
  }

  return (
    <div className="relative" data-enter style={{ animationDelay: "180ms" }}>
      <div
        className="pointer-events-none absolute -left-10 top-24 size-44 rounded-full border border-iris/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 -top-10 size-64 rounded-full border border-brand/10"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[30px] border border-mist bg-white/65 p-4 shadow-soft backdrop-blur-sm md:p-6">
        <div
          className="dot-grid pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between gap-4 px-1 pb-4">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate">
            Delivery map
          </p>
          <p className="inline-flex items-center gap-1.5 text-[0.68rem] text-slate">
            <span className="signal-dot" aria-hidden="true" />
            Select a node
          </p>
        </div>

        <div className="hidden md:block">
          <svg
            viewBox="0 0 640 520"
            className="h-auto w-full"
            role="group"
            aria-label="Interactive diagram of a typical cloud delivery path"
          >
            {edges.map((edge, index) => {
              const coreEdge = [
                "visitor-edge",
                "edge-compute",
                "compute-data",
                "data-observe",
              ].includes(`${edge.from}-${edge.to}`);
              const active = coreEdge || isEdgeActive(edge, selectedId);
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={edgePath(edge)}
                  fill="none"
                  stroke={active ? "var(--color-brand)" : "var(--color-iris)"}
                  strokeWidth={active ? 2.2 : 1.2}
                  strokeOpacity={active ? 1 : 0.34}
                  strokeLinecap="round"
                  style={{
                    opacity: drawn ? 1 : 0,
                    transition: `opacity 650ms var(--ease-out) ${
                      index * 90
                    }ms, stroke 180ms var(--ease-out), stroke-width 180ms var(--ease-out)`,
                  }}
                />
              );
            })}

            {nodes.map((node) => {
              const selected = node.id === selectedId;
              const core = node.tone === "core";
              const learning = node.tone === "learning";
              const fill = selected
                ? "var(--color-brand)"
                : core
                  ? "var(--color-iris-soft)"
                  : "var(--color-surface)";
              const stroke = selected
                ? "var(--color-brand)"
                : core
                  ? "var(--color-iris)"
                  : learning
                    ? "var(--color-coral)"
                    : "var(--color-mist)";
              const textColor = selected
                ? "#ffffff"
                : core
                  ? "var(--color-ink)"
                  : "var(--color-slate)";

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
                    width={node.w}
                    height={node.h}
                    rx={14}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={selected ? 2 : 1.2}
                    className="transition-[fill,stroke] duration-200"
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 + 4}
                    textAnchor="middle"
                    fill={textColor}
                    fontSize={13}
                    fontWeight={600}
                    fontFamily="var(--font-sans)"
                  >
                    {node.label}
                  </text>
                  {selected ? (
                    <circle
                      cx={node.x + node.w - 9}
                      cy={node.y + 9}
                      r={3.5}
                      fill="var(--color-coral)"
                    />
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-5 md:hidden">
          <ol className="relative ml-4 border-l border-brand/20 pl-5">
            {corePath.map((node, index) => (
              <li key={node.id} className="relative pb-4 last:pb-0">
                <span
                  className={cn(
                    "absolute -left-[1.7rem] top-2 size-2 rounded-full border-2",
                    selectedId === node.id
                      ? "border-brand bg-brand"
                      : "border-brand/30 bg-ivory",
                  )}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={selectedId === node.id}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-between rounded-xl border px-3.5 text-left text-sm font-semibold transition-colors",
                    selectedId === node.id
                      ? "border-brand bg-brand text-white"
                      : "border-mist bg-white/70 text-ink hover:border-brand/30",
                  )}
                >
                  <span>{node.label}</span>
                  <span
                    className={cn(
                      "text-[0.65rem] font-medium tabular-nums",
                      selectedId === node.id
                        ? "text-white/85"
                        : "text-slate",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-2 gap-2">
            {toolNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={selectedId === node.id}
                className={cn(
                  "min-h-11 rounded-xl border px-3 text-left text-sm font-medium transition-colors",
                  selectedId === node.id
                    ? "border-brand bg-brand text-white"
                    : "border-mist bg-white/70 text-slate hover:border-brand/30 hover:text-ink",
                )}
              >
                {node.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-4 rounded-2xl border border-mist bg-ivory/70 p-4"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
              {selectedNode.label}
            </p>
            <span className="text-[0.65rem] text-slate">Selected</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate">
            {selectedNode.description}
          </p>
        </div>

        <p className="mt-3 px-1 text-[0.68rem] leading-5 text-slate">
          A typical delivery path — not a client architecture. The coral ring
          marks nodes still on a learning path.
        </p>
      </div>
    </div>
  );
}
