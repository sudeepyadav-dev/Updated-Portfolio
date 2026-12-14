import { useState } from 'react';
import { ArrowDown, Braces, Terminal } from 'lucide-react';

type InspectorTab = 'architecture' | 'code';

export function BackendHeroVisual() {
  const [activeTab, setActiveTab] = useState<InspectorTab>('architecture');

  return (
    <div className="surface-card relative w-full min-w-0 overflow-hidden rounded-[10px]">
      {/* Crisp top hairline gradient */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#4a9eff] to-transparent"
      />

      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c2d3f] px-4 py-3 sm:px-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5e7c96]">
          // c3 hrms · outbox flow
        </span>

        <div className="flex shrink-0 gap-1 rounded border border-[#1c2d3f] bg-[#0b0f14] p-0.5">
          <button
            type="button"
            onClick={() => setActiveTab('architecture')}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10.5px] transition-colors ${
              activeTab === 'architecture'
                ? 'bg-[#4a9eff]/15 text-[#4a9eff]'
                : 'text-[#5e7c96] hover:text-[#b8cfe0]'
            }`}
          >
            <Terminal className="h-3 w-3" aria-hidden="true" />
            Flow
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('code')}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[10.5px] transition-colors ${
              activeTab === 'code'
                ? 'bg-[#4a9eff]/15 text-[#4a9eff]'
                : 'text-[#5e7c96] hover:text-[#b8cfe0]'
            }`}
          >
            <Braces className="h-3 w-3" aria-hidden="true" />
            Java 21
          </button>
        </div>
      </div>

      {activeTab === 'architecture' ? (
        <div className="p-4 sm:p-6">
          {/* Mobile-native stacked topology (< 640px) — zero clipping on phones */}
          <div className="flex flex-col items-center gap-2 sm:hidden">
            <div className="w-full rounded border border-[#1c2d3f] bg-[#141e2c] px-3 py-2 text-center font-mono text-[11px]">
              <span className="text-[#e8f2ff]">[Angular / Client]</span>
              <span className="mt-0.5 block text-[10px] text-[#5e7c96]">HTTPS + Bearer JWT</span>
            </div>
            <ArrowDown className="h-3.5 w-3.5 text-[#4a9eff]" aria-hidden="true" />
            <div className="w-full rounded border border-[#4a9eff]/35 bg-[#4a9eff]/10 px-3 py-2 text-center font-mono text-[11px]">
              <span className="font-semibold text-[#4a9eff]">[Spring Cloud Gateway]</span>
              <span className="mt-0.5 block text-[10px] text-[#3ddc84]">JWT Filter + RBAC</span>
            </div>
            <ArrowDown className="h-3.5 w-3.5 text-[#4a9eff]" aria-hidden="true" />
            <div className="grid w-full grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
              <div className="rounded border border-[#1c2d3f] bg-[#141e2c] px-1.5 py-2 text-[#e8f2ff]">
                Auth Svc
              </div>
              <div className="rounded border border-[#1c2d3f] bg-[#141e2c] px-1.5 py-2 text-[#e8f2ff]">
                Leave Svc
              </div>
              <div className="rounded border border-[#1c2d3f] bg-[#141e2c] px-1.5 py-2 text-[#e8f2ff]">
                Worklist
              </div>
            </div>
            <ArrowDown className="h-3.5 w-3.5 text-[#4a9eff]" aria-hidden="true" />
            <div className="w-full rounded border border-[#f0a500]/30 bg-[#141e2c] px-3 py-2 text-center font-mono text-[11px]">
              <span className="text-[#e8f2ff]">[SQL Server + Outbox]</span>
              <span className="mt-0.5 block text-[10px] text-[#f0a500]">Single ACID TX</span>
            </div>
            <ArrowDown className="h-3.5 w-3.5 text-[#4a9eff]" aria-hidden="true" />
            <div className="w-full rounded border border-[#1c2d3f] bg-[#141e2c] px-3 py-2 text-center font-mono text-[11px]">
              <span className="text-[#4a9eff]">[Apache Kafka Bus]</span>
              <span className="mt-0.5 block text-[10px] text-[#7a9ab8]">
                Redis Cache · Event Consumers
              </span>
            </div>
          </div>

          {/* Desktop/tablet monospace ASCII topology (>= 640px) */}
          <div className="hidden overflow-x-auto font-mono text-[11.5px] leading-[1.6] sm:block">
            <pre className="text-[#7a9ab8]">
              <span className="text-[#5e7c96]">  edge &amp; identity{'\n'}</span>
              <span className="text-[#e8f2ff]">  [Angular / Client]</span>
              <span className="text-[#243648]"> ──► </span>
              <span className="text-[#4a9eff]">[Spring Cloud Gateway]</span>
              <span className="text-[#3ddc84]"> ← JWT + RBAC{'\n'}</span>
              <span className="text-[#243648]">                                  │{'\n'}</span>
              <span className="text-[#243648]">          ┌───────────────────────┼───────────────────────┐{'\n'}</span>
              <span className="text-[#243648]">          ▼                       ▼                       ▼{'\n'}</span>
              <span className="text-[#e8f2ff]">   [Auth Service]          [Leave Service]        [Worklist Svc]{'\n'}</span>
              <span className="text-[#5e7c96]">    LDAP · S2S Token       Policy · Scheduler      Task Routing{'\n'}</span>
              <span className="text-[#243648]">                                  │{'\n'}</span>
              <span className="text-[#243648]">                                  ▼{'\n'}</span>
              <span className="text-[#e8f2ff]">                      [SQL Server + Outbox]</span>
              <span className="text-[#f0a500]"> ← single ACID TX{'\n'}</span>
              <span className="text-[#243648]">                                  │{'\n'}</span>
              <span className="text-[#243648]">                                  ▼{'\n'}</span>
              <span className="text-[#e8f2ff]">   [Redis Cache]</span>
              <span className="text-[#243648]"> ◄──► </span>
              <span className="text-[#4a9eff]">[Apache Kafka Bus]</span>
              <span className="text-[#243648]"> ──► </span>
              <span className="text-[#e8f2ff]">[Event Consumers]</span>
            </pre>
          </div>

          {/* 2x2 Verified Stack Capabilities */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
            <div className="surface-card-nested min-w-0 rounded-md px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-display text-sm font-bold text-[#4a9eff] sm:text-base">
                Java 8 / 17 / 21
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                Spring Boot · Security · JPA
              </p>
            </div>
            <div className="surface-card-nested min-w-0 rounded-md px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-display text-sm font-bold text-[#4a9eff] sm:text-base">
                Outbox + Kafka
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                Event-Driven Consistency
              </p>
            </div>
            <div className="surface-card-nested min-w-0 rounded-md px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-display text-sm font-bold text-[#e8f2ff] sm:text-base">
                JWT + LDAP
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                Gateway &amp; S2S Auth
              </p>
            </div>
            <div className="surface-card-nested min-w-0 rounded-md px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-display text-sm font-bold text-[#e8f2ff] sm:text-base">
                SQL + Redis
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                SQL Server · PostgreSQL
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full overflow-x-auto bg-[#070b10] p-4 sm:p-5">
          <pre className="font-mono text-[11px] leading-relaxed text-[#7ecfff] sm:text-[11.5px]">
            <code>
              <span className="text-[#5e7c96]">// LeaveDecisionService.java — Atomic State + Outbox</span>
              {'\n'}
              <span className="text-[#ff79c6]">@Service</span>
              {'\n'}
              <span className="text-[#ff79c6]">public class</span>{' '}
              <span className="text-[#e8f2ff]">LeaveDecisionService</span> {'{\n\n'}
              {'  '}<span className="text-[#ff79c6]">@Transactional</span>
              {'\n'}
              {'  '}<span className="text-[#ff79c6]">public</span> LeaveResponse{' '}
              <span className="text-[#3ddc84]">applyLeave</span>(LeaveRequestCmd cmd) {'{\n'}
              {'    '}policyValidator.<span className="text-[#3ddc84]">verify</span>(cmd.employeeId(), cmd.range());{'\n'}
              {'    '}<span className="text-[#ff79c6]">var</span> saved = leaveRepo.<span className="text-[#3ddc84]">save</span>(LeaveEntity.<span className="text-[#3ddc84]">from</span>(cmd));{'\n\n'}
              {'    '}outboxRepo.<span className="text-[#3ddc84]">save</span>(OutboxEvent.<span className="text-[#3ddc84]">of</span>({'\n'}
              {'      '}<span className="text-[#f1fa8c]">"leave.submitted"</span>, saved.getId(), saved.toPayload(){'\n'}
              {'    '}));{'\n'}
              {'    '}<span className="text-[#ff79c6]">return</span> LeaveResponse.<span className="text-[#3ddc84]">from</span>(saved);{'\n'}
              {'  }'}{'\n'}
              {'}'}
            </code>
          </pre>
        </div>
      )}
    </div>
  );
}
