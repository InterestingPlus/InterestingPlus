import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { UseCaseIdea } from '../../types/data';
import { buildQuoteUrl } from '../../utils/dataHelpers';

interface UseCaseIdeasGridProps {
  serviceSlug: string;
  ideas: UseCaseIdea[];
}

export function UseCaseIdeasGrid({ serviceSlug, ideas }: UseCaseIdeasGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ideas.map((idea) => (
        <Link
          key={idea.label}
          to={buildQuoteUrl(serviceSlug, idea.label)}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:border-[#0EA5E9] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-base font-bold text-[#0B1120] group-hover:text-[#0284C7] transition-colors">
                {idea.label}
              </h3>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0284C7] transition-colors mt-0.5" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{idea.summary}</p>
          </div>
          <span className="mt-4 text-xs font-semibold text-[#0D9488] group-hover:text-[#0B1120] transition-colors">
            Request quote for this
          </span>
        </Link>
      ))}
    </div>
  );
}
