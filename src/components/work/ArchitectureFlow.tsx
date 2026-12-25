import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ArchitectureNode } from '../../types/data';

interface ArchitectureFlowProps {
  nodes: ArchitectureNode[];
}

export function ArchitectureFlow({ nodes }: ArchitectureFlowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5 items-stretch">
        {nodes.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <div key={node.step} className="relative flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`flex-1 rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#0EA5E9] ${
                  isActive
                    ? 'border-[#0EA5E9] bg-[#0B1120] text-white shadow-sm'
                    : 'border-slate-200 bg-[#F8FAFC] text-[#0B1120] hover:border-slate-300'
                }`}
              >
                <div
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-sky-400' : 'text-slate-400'
                  }`}
                >
                  {node.step}
                </div>
                <div className="mt-1.5 font-display text-sm font-bold leading-snug">
                  {node.label}
                </div>
                <div
                  className={`mt-1 text-xs leading-snug ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {node.sublabel}
                </div>
              </button>
              {index < nodes.length - 1 && (
                <div
                  className="hidden md:flex items-center justify-center shrink-0 text-slate-300"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 px-5 py-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-bold text-[#0B1120]">
              {activeNode.step}. {activeNode.label} — {activeNode.sublabel}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{activeNode.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
}
