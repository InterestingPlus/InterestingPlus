'use client';

import { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FileCheck,
  Globe,
  Layers,
  MousePointer2,
  Send,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { company } from '../../utils/dataHelpers';

/**
 * Editorial Visual #1 — Warm apricot rounded canvas with floating interactive selector chips
 * and a studio delivery preview card (mirroring the reference Talent Marketplace graphic).
 */
export function BuildSelectorGraphic() {
  const [selected, setSelected] = useState('Web Portal');
  const chips = [
    { label: 'Web Portal', icon: Globe },
    { label: 'Inventory', icon: Layers },
    { label: 'Mobile App', icon: Smartphone },
    { label: 'Billing POS', icon: FileCheck },
    { label: '3–6 Weeks', icon: Clock },
    { label: 'Automation', icon: Workflow },
  ];

  return (
    <div className="warm-showcase-surface relative rounded-[28px] p-7 sm:p-10 flex flex-col items-center justify-center min-h-[340px] shadow-xs">
      <div className="flex flex-wrap justify-center gap-2.5 max-w-sm">
        {chips.map((chip) => {
          const Icon = chip.icon;
          const active = selected === chip.label;
          return (
            <button
              key={chip.label}
              type="button"
              onClick={() => setSelected(chip.label)}
              aria-pressed={active}
              className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all shadow-sm ${
                active
                  ? 'bg-[#EFEAFF] text-[#5B21B6] ring-2 ring-[#7C5CFA] -translate-y-0.5'
                  : 'bg-white text-[#0D0E11] hover:bg-[#FFFDFC]'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#7C5CFA]' : 'text-slate-500'}`} />
              {chip.label}
              {active && (
                <MousePointer2
                  className="pointer-events-none absolute -bottom-3 -right-2 h-4 w-4 text-[#0D0E11] fill-white drop-shadow-xs"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Floating studio summary card */}
      <div className="mt-8 w-full max-w-sm rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_rgba(13,14,17,0.12)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={company.logo}
            alt="INTERESTING Plus"
            className="h-10 w-10 rounded-full object-cover shrink-0 border border-slate-100"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-sm font-bold text-[#0D0E11] truncate">
              <span>{selected}</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
            </div>
            <div className="text-xs text-slate-500 truncate">Milestone scope · Weekly demos</div>
          </div>
        </div>
        <span className="rounded-full bg-[#0D0E11] px-3.5 py-1.5 text-[11px] font-semibold text-white whitespace-nowrap shrink-0">
          Ready
        </span>
      </div>
    </div>
  );
}

/**
 * Editorial Visual #2 — Crisp white live case study snapshot card sitting on warm blush surface
 * (mirroring the reference AIR interview card).
 */
export function CaseStudySnapshotGraphic() {
  return (
    <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(13,14,17,0.05)]">
      <div className="flex items-center justify-between rounded-xl bg-[#FDF6F2] px-3.5 py-2.5 text-xs mb-4">
        <span className="font-semibold text-[#C2410C] flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#EA7D6C]" />
          Live Ecosystem · A.F. Infosys
        </span>
        <span className="text-slate-500 font-mono">Gujarat, IN</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
        <div className="sm:col-span-6 rounded-xl bg-[#0C1829] p-4 text-white flex flex-col justify-between min-h-[168px]">
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Unified Backend</span>
            <span className="text-[#C4B5FD] font-mono">Node + Mongo</span>
          </div>
          <div className="my-3 space-y-2">
            <div className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium">
              Admin CRM &amp; Payroll
            </div>
            <div className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium">
              Field Survey Android App
            </div>
          </div>
          <div className="text-[11px] text-slate-400">Synced with Sheets &amp; Drive</div>
        </div>

        <div className="sm:col-span-6 rounded-xl border border-slate-100 bg-[#FAF9FC] p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#0D0E11]">Automation Flow</div>
            <ul className="mt-2.5 space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7C5CFA]" />
                5-head tax valuation
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA7D6C]" />
                Chrome auto data-entry
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                A4 bulk tax bill print
              </li>
            </ul>
          </div>
          <div className="mt-3 border-t border-slate-200/70 pt-2.5 flex items-center justify-between text-xs">
            <span className="text-slate-500">MVP Delivery</span>
            <span className="font-bold text-[#0D0E11] tabular-nums">6 Weeks</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#F5F1FF] p-3">
          <div className="font-display text-lg font-extrabold text-[#6D28D9] tabular-nums">4</div>
          <div className="text-[11px] text-slate-600">Platforms unified</div>
        </div>
        <div className="rounded-xl bg-[#FDF6F2] p-3">
          <div className="font-display text-lg font-extrabold text-[#D95D39] tabular-nums">18 mos</div>
          <div className="text-[11px] text-slate-600">Ongoing scale</div>
        </div>
        <div className="rounded-xl bg-[#F1FBF6] p-3">
          <div className="font-display text-lg font-extrabold text-[#047857] tabular-nums">1 API</div>
          <div className="text-[11px] text-slate-600">Shared core</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial Visual #3 — Clean white 5-step horizontal automation pipeline card
 * (mirroring the reference Nexus Automation Running graphic).
 */
export function AutomationPipelineGraphic() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { label: 'Trigger', sub: 'Form / Sheet', icon: Briefcase, note: 'New inquiry or survey entry arrives from web, app, or portal.' },
    { label: 'Extract', sub: 'Parse data', icon: Cpu, note: 'Rules or AI extract key fields and reject duplicate entries cleanly.' },
    { label: 'Store', sub: 'DB + Drive', icon: Database, note: 'Records save to MongoDB with low-cost Google Sheets/Drive backup.' },
    { label: 'Sync', sub: 'Extension', icon: Workflow, note: 'Browser extension auto-fills repetitive portal screens in seconds.' },
    { label: 'Notify', sub: 'WhatsApp', icon: Send, note: 'Instant PDF bill or status alert dispatches to your team or client.' },
  ];

  const current = steps[activeStep];

  return (
    <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-5 sm:p-6 shadow-[0_12px_40px_rgba(13,14,17,0.05)]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F48F78]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </div>
        <span className="text-[11px] font-mono font-semibold text-[#D95D39]">
          WORKFLOW AUTOMATION
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const active = idx === activeStep;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => setActiveStep(idx)}
              aria-pressed={active}
              className={`rounded-xl border p-2.5 text-center transition-all ${
                active
                  ? 'border-[#F48F78] bg-[#FDF6F2] shadow-xs -translate-y-0.5'
                  : 'border-slate-100 bg-[#FAFAFC] hover:border-slate-200'
              }`}
            >
              <Icon
                className={`mx-auto h-4 w-4 ${active ? 'text-[#D95D39]' : 'text-slate-500'}`}
              />
              <div className="mt-1.5 text-[11px] font-bold text-[#0D0E11]">{step.label}</div>
              <div className="text-[10px] text-slate-500 hidden sm:block">{step.sub}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[#F6DDD0] bg-[#FDF6F2] px-3.5 py-2.5 text-xs text-slate-700">
        <strong className="text-[#C2410C]">{current.label}:</strong> {current.note}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#F5F1FF] p-3">
          <div className="font-display text-lg font-extrabold text-[#6D28D9] tabular-nums">MV3</div>
          <div className="text-[11px] text-slate-600">Chrome autofill</div>
        </div>
        <div className="rounded-xl bg-[#F1FBF6] p-3">
          <div className="font-display text-lg font-extrabold text-[#047857] tabular-nums">24/7</div>
          <div className="text-[11px] text-slate-600">WhatsApp &amp; AI</div>
        </div>
        <div className="rounded-xl bg-[#FDF6F2] p-3">
          <div className="font-display text-lg font-extrabold text-[#D95D39] tabular-nums">Zero</div>
          <div className="text-[11px] text-slate-600">Copy-paste lag</div>
        </div>
      </div>
    </div>
  );
}
