import { useState } from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { ArchitectureDiagramViewer } from '../components/architecture/ArchitectureDiagramViewer';
import { architectureDiagrams } from '../data/architecture';

export function ArchitecturePage() {
  const [activeId, setActiveId] = useState<string>(architectureDiagrams[0].id);
  const currentDiagram =
    architectureDiagrams.find((d) => d.id === activeId) ?? architectureDiagrams[0];

  return (
    <PageWrapper
      title="System Design & Architecture"
      description="Interactive architecture diagrams for Microservices, API Gateway + JWT, Kafka Event-Driven Architecture, Transactional Outbox Pattern, and Employee/Leave integration."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="System Design"
          title="Architecture &amp; Distributed Flows"
          description="Interactive component blueprints illustrating routing, security boundaries, asynchronous messaging, and data consistency patterns used in enterprise Java backends."
        />

        {/* Diagram Switcher */}
        <div
          role="tablist"
          aria-label="System architecture blueprints"
          className="mb-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {architectureDiagrams.map((diagram, idx) => {
            const isActive = diagram.id === currentDiagram.id;
            return (
              <button
                key={diagram.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(diagram.id)}
                className={`rounded-xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-blue-500/50 bg-blue-500/15 shadow-lg shadow-blue-950/30'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-[10px] text-blue-400">0{idx + 1}</span>
                <p className="mt-1 font-display text-xs font-semibold leading-snug text-white sm:text-sm">
                  {diagram.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Interactive Diagram */}
        <ArchitectureDiagramViewer key={currentDiagram.id} diagram={currentDiagram} />
      </div>
    </PageWrapper>
  );
}
