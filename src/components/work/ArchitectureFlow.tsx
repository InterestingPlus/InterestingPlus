'use client';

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
    <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-5 sm:p-7 shadow-[0_10px_32px_rgba(13,14,17,0.04)]">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5 items-stretch">
        {nodes.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <div key={node.step} className="relative flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`flex-1 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#7C5CFA] ${
                  isActive
                    ? 'border-[#0D0E11] bg-[#0D0E11] text-white shadow-sm'
                    : 'border-[#EDE4DE] bg-[#FDF6F2]/70 text-[#0D0E11] hover:border-[#7C5CFA]/40'
                }`}
              >
                <div
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#F48F78]' : 'text-[#7C5CFA]'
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
        <div className="mt-5 rounded-xl bg-[#FDF6F2] border border-[#F0E2DA] px-5 py-4">
          <p className="font-display text-sm font-bold text-[#0D0E11]">
            {activeNode.step}. {activeNode.label} — {activeNode.sublabel}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#4B505A]">{activeNode.detail}</p>
        </div>
      )}
    </div>
  );
}
