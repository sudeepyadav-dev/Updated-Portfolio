import { useState } from 'react';
import { Braces, Terminal } from 'lucide-react';

type InspectorTab = 'architecture' | 'code';

export function BackendHeroVisual() {
  const [activeTab, setActiveTab] = useState<InspectorTab>('architecture');

  return (
    <div className="surface-card relative overflow-hidden rounded-[10px]">
      {/* Crisp top hairline gradient */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#4a9eff] to-transparent"
      />

      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#1c2d3f] px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#5e7c96]">
          // c3 hrms — microservices &amp; outbox flow
        </span>

        <div className="flex gap-1 rounded border border-[#1c2d3f] bg-[#0b0f14] p-0.5">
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
        <div className="p-5 sm:p-6">
          <div className="overflow-x-auto font-mono text-[11.5px] leading-[1.6]">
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

          {/* 2x2 Verified Stack Capabilities (No Fake Latency Metrics) */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="surface-card-nested rounded-md px-4 py-3">
              <p className="font-display text-base font-bold text-[#4a9eff]">Java 8 / 17 / 21</p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                Spring Boot · Security · JPA
              </p>
            </div>
            <div className="surface-card-nested rounded-md px-4 py-3">
              <p className="font-display text-base font-bold text-[#4a9eff]">Outbox + Kafka</p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                Event-Driven Consistency
              </p>
            </div>
            <div className="surface-card-nested rounded-md px-4 py-3">
              <p className="font-display text-base font-bold text-[#e8f2ff]">JWT + LDAP</p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                Gateway &amp; S2S Auth
              </p>
            </div>
            <div className="surface-card-nested rounded-md px-4 py-3">
              <p className="font-display text-base font-bold text-[#e8f2ff]">SQL + Redis</p>
              <p className="mt-0.5 font-mono text-[10px] text-[#5e7c96]">
                SQL Server · PostgreSQL
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#070b10] p-5">
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-[#7ecfff]">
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
