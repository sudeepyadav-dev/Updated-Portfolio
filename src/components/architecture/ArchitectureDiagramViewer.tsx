import { useState } from 'react';
import { ArrowRight, Info, Layers } from 'lucide-react';
import { ArchitectureDiagramSpec, ArchitectureNode } from '../../types/portfolio';

interface ArchitectureDiagramViewerProps {
  diagram: ArchitectureDiagramSpec;
}

const toneStyles: Record<
  ArchitectureNode['tone'],
  { fill: string; stroke: string; badge: string; text: string }
> = {
  blue: {
    fill: 'rgba(59, 130, 246, 0.12)',
    stroke: 'rgba(96, 165, 250, 0.55)',
    badge: 'border-blue-500/30 bg-blue-500/15 text-blue-300',
    text: '#93c5fd',
  },
  violet: {
    fill: 'rgba(139, 92, 246, 0.12)',
    stroke: 'rgba(167, 139, 250, 0.55)',
    badge: 'border-violet-500/30 bg-violet-500/15 text-violet-300',
    text: '#c4b5fd',
  },
  emerald: {
    fill: 'rgba(16, 185, 129, 0.10)',
    stroke: 'rgba(52, 211, 153, 0.50)',
    badge: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
    text: '#6ee7b7',
  },
  amber: {
    fill: 'rgba(245, 158, 11, 0.10)',
    stroke: 'rgba(251, 191, 36, 0.50)',
    badge: 'border-amber-500/30 bg-amber-500/15 text-amber-300',
    text: '#fcd34d',
  },
  slate: {
    fill: 'rgba(148, 163, 184, 0.08)',
    stroke: 'rgba(148, 163, 184, 0.40)',
    badge: 'border-slate-500/30 bg-slate-500/15 text-slate-300',
    text: '#cbd5e1',
  },
};

function getAnchorPoint(source: ArchitectureNode, target: ArchitectureNode) {
  const sx = source.x + source.width / 2;
  const sy = source.y + source.height / 2;
  const tx = target.x + target.width / 2;
  const ty = target.y + target.height / 2;
  const dx = tx - sx;
  const dy = ty - sy;

  if (Math.abs(dx) > Math.abs(dy)) {
    return {
      x1: dx >= 0 ? source.x + source.width : source.x,
      y1: sy,
      x2: dx >= 0 ? target.x : target.x + target.width,
      y2: ty,
    };
  }

  return {
    x1: sx,
    y1: dy >= 0 ? source.y + source.height : source.y,
    x2: tx,
    y2: dy >= 0 ? target.y : target.y + target.height,
  };
}

export function ArchitectureDiagramViewer({ diagram }: ArchitectureDiagramViewerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(diagram.nodes[0]?.id ?? '');

  const nodeMap = new Map(diagram.nodes.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedNodeId) ?? diagram.nodes[0];

  return (
    <div className="surface-card w-full min-w-0 rounded-xl p-5 sm:p-7">
      {/* Diagram Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 lg:flex-row lg:items-center">
        <div>
          <p className="font-mono text-xs text-blue-400">{diagram.subtitle}</p>
          <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
            {diagram.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">{diagram.summary}</p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">
          <Info className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          Click any component node to inspect responsibility
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="overflow-x-auto rounded-lg border border-white/[0.08] bg-[#080a10] p-3">
        <svg
          viewBox="0 0 900 400"
          role="img"
          aria-label={`${diagram.title} system architecture diagram`}
          className="min-w-[680px] w-full h-auto select-none"
        >
          <defs>
            <marker
              id={`arrow-${diagram.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#60a5fa" />
            </marker>
            <pattern
              id={`grid-${diagram.id}`}
              width="30"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="900" height="400" fill={`url(#grid-${diagram.id})`} />

          {/* Edges */}
          {diagram.edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const { x1, y1, x2, y2 } = getAnchorPoint(fromNode, toNode);
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;
            const isHighlighted =
              selectedNode?.id === edge.from || selectedNode?.id === edge.to;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#60a5fa' : 'rgba(148, 163, 184, 0.35)'}
                  strokeWidth={isHighlighted ? 2 : 1.5}
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                  markerEnd={`url(#arrow-${diagram.id})`}
                />
                <rect
                  x={midX - 52}
                  y={midY - 10}
                  width="104"
                  height="18"
                  rx="4"
                  fill="#0b0d13"
                  stroke="rgba(255,255,255,0.1)"
                />
                <text
                  x={midX}
                  y={midY + 3}
                  textAnchor="middle"
                  fill={isHighlighted ? '#bfdbfe' : '#94a3b8'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {diagram.nodes.map((node) => {
            const tone = toneStyles[node.tone];
            const isSelected = selectedNode?.id === node.id;

            return (
              <g
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedNodeId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height={node.height}
                  rx="10"
                  fill={tone.fill}
                  stroke={isSelected ? '#ffffff' : tone.stroke}
                  strokeWidth={isSelected ? 2 : 1.25}
                />
                <text
                  x={node.x + node.width / 2}
                  y={node.y + node.height / 2 - 4}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + node.width / 2}
                  y={node.y + node.height / 2 + 15}
                  textAnchor="middle"
                  fill={tone.text}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Component Inspector + Data Flow */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {selectedNode && (
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                Selected Component
              </span>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                  toneStyles[selectedNode.tone].badge
                }`}
              >
                {selectedNode.sublabel}
              </span>
            </div>
            <h3 className="mt-2 font-display text-lg font-semibold text-white">
              {selectedNode.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {selectedNode.responsibility}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedNode.tech.map((t) => (
                <span key={t} className="pill-badge font-mono text-[11px]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-5 lg:col-span-7">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
            Component Data Flow
          </h3>
          <ol className="mt-3 space-y-2.5">
            {diagram.dataFlowSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-blue-500/15 font-mono text-[11px] font-semibold text-blue-300">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Select other nodes in the diagram above to trace their boundaries.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
