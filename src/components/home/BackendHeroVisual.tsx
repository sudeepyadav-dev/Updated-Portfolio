import { useState } from 'react';
import { Braces, CheckCircle2, Database, Layers, Lock, Radio, Server } from 'lucide-react';

type InspectorTab = 'topology' | 'code';

export function BackendHeroVisual() {
  const [activeTab, setActiveTab] = useState<InspectorTab>('topology');

  return (
    <div className="surface-card relative overflow-hidden rounded-xl border border-white/[0.09] shadow-2xl shadow-black/50">
      {/* Subtle top accent line */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-400/60 to-violet-400/60"
      />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0b0d13]/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-blue-400/80" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            c3-backend-topology.spec
          </span>
        </div>

        <div className="flex rounded-md border border-white/10 bg-white/[0.03] p-0.5">
          <button
            type="button"
            onClick={() => setActiveTab('topology')}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
              activeTab === 'topology'
                ? 'bg-blue-500/20 text-blue-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            Topology
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('code')}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition-colors ${
              activeTab === 'code'
                ? 'bg-violet-500/20 text-violet-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Braces className="h-3 w-3" aria-hidden="true" />
            Java 21
          </button>
        </div>
      </div>

      {activeTab === 'topology' ? (
        <div className="space-y-4 p-5">
          {/* Request Edge */}
          <div className="flex items-center justify-between rounded-lg border border-blue-500/25 bg-blue-500/[0.07] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs font-semibold text-white">Spring Cloud Gateway</p>
                <p className="text-[11px] text-slate-400">JWT Filter · Eureka Route Resolution</p>
              </div>
            </div>
            <span className="rounded border border-blue-400/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-300">
              EDGE
            </span>
          </div>

          {/* Service Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
              <div className="flex items-center gap-2 text-violet-300">
                <Server className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold">Auth Service</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                LDAP Bind · RBAC · Service-to-Service Tokens
              </p>
            </div>

            <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
              <div className="flex items-center gap-2 text-blue-300">
                <Server className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold">Leave &amp; Worklist</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                Policy Validation · Auto-Reject Scheduler
              </p>
            </div>
          </div>

          {/* Persistence + Messaging */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.05] p-3">
              <div className="flex items-center gap-2 text-emerald-300">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold">SQL Server + Outbox</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                ACID State + Event Table in Single TX
              </p>
            </div>

            <div className="rounded-lg border border-violet-500/20 bg-violet-500/[0.06] p-3">
              <div className="flex items-center gap-2 text-violet-300">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold">Apache Kafka + Redis</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                Async Event Bus · Low-Latency Cache
              </p>
            </div>
          </div>

          {/* Footer metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3 font-mono text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Pattern: Transactional Outbox
            </span>
            <span>OpenFeign · Zipkin · Docker</span>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5">
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-slate-300">
            <code>
              <span className="text-violet-400">@Service</span>
              {'\n'}
              <span className="text-blue-400">public class</span>{' '}
              <span className="text-slate-100">LeaveDecisionService</span> {'{\n\n'}
              {'  '}<span className="text-violet-400">@Transactional</span>
              {'\n'}
              {'  '}<span className="text-blue-400">public</span> LeaveResponse{' '}
              <span className="text-blue-300">applyLeave</span>(LeaveRequestCmd cmd) {'{\n'}
              {'    '}policyValidator.verify(cmd.employeeId(), cmd.range());{'\n'}
              {'    '}<span className="text-blue-400">var</span> saved = leaveRepo.save(LeaveEntity.from(cmd));{'\n\n'}
              {'    '}<span className="text-slate-500">// Atomic Outbox row prevents dual-write loss</span>
              {'\n'}
              {'    '}outboxRepo.save(OutboxEvent.of({'\n'}
              {'      '}<span className="text-emerald-300">"leave.submitted"</span>, saved.getId(), saved.toPayload(){'\n'}
              {'    '}));{'\n'}
              {'    '}<span className="text-blue-400">return</span> LeaveResponse.from(saved);{'\n'}
              {'  }'}{'\n'}
              {'}'}
            </code>
          </pre>
        </div>
      )}
    </div>
  );
}
