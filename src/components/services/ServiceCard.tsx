import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../../types/data';
import { buildQuoteUrl } from '../../utils/dataHelpers';
import { getIconByName } from '../../utils/iconMap';

interface ServiceCardProps {
  service: ServiceItem;
  highlightQuery?: string;
}

export function ServiceCard({ service, highlightQuery = '' }: ServiceCardProps) {
  const Icon = getIconByName(service.icon);
  const query = highlightQuery.trim().toLowerCase();

  // Prioritize matching use-case ideas first when user searches
  const orderedIdeas = query
    ? [...service.useCaseIdeas].sort((a, b) => {
        const aMatch = `${a.label} ${a.summary}`.toLowerCase().includes(query) ? 1 : 0;
        const bMatch = `${b.label} ${b.summary}`.toLowerCase().includes(query) ? 1 : 0;
        return bMatch - aMatch;
      })
    : service.useCaseIdeas;

  const visibleIdeas = orderedIdeas.slice(0, 3);
  const extraCount = service.useCaseIdeas.length - visibleIdeas.length;

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#0EA5E9]/50 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0B1120] transition-colors group-hover:bg-sky-50 group-hover:text-[#0284C7]">
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-mono text-xs text-slate-400 tabular-nums">{service.indexLabel}</span>
      </div>

      <p className="mt-4 text-xs font-medium text-slate-500">
        {service.category} · <span className="tabular-nums">{service.deliveryTime}</span>
      </p>

      <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#0B1120] leading-snug">
        <Link
          to={`/services/${service.slug}`}
          className="hover:text-[#0284C7] transition-colors focus-visible:outline-2 focus-visible:outline-[#0EA5E9] rounded"
        >
          {service.shortTitle}
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
        {service.shortTagline}
      </p>

      {/* Interactive Use-Case Buttons */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs font-semibold text-slate-700 mb-2.5">What you can build</p>
        <div className="flex flex-wrap gap-1.5">
          {visibleIdeas.map((idea) => {
            const isMatched = query && idea.label.toLowerCase().includes(query);
            return (
              <Link
                key={idea.label}
                to={buildQuoteUrl(service.slug, idea.label)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  isMatched
                    ? 'bg-sky-100 text-[#0369A1]'
                    : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0284C7]'
                }`}
              >
                {idea.label}
              </Link>
            );
          })}
          {extraCount > 0 && (
            <Link
              to={`/services/${service.slug}`}
              className="px-2 py-1 text-xs font-medium text-slate-500 hover:text-[#0284C7]"
            >
              +{extraCount} more
            </Link>
          )}
        </div>
      </div>

      <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 mt-5">
        <div className="text-sm">
          <span className="text-slate-500 text-xs block">Starting from</span>
          <span className="font-display font-bold text-[#0B1120] tabular-nums">
            {service.startingPrice}
          </span>
        </div>
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0B1120] transition-colors whitespace-nowrap"
        >
          View details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
