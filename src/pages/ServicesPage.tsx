import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { ServiceCard } from '../components/services/ServiceCard';
import { filterServices, getServiceCategories, services } from '../utils/dataHelpers';

export function ServicesPage() {
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = useMemo(() => getServiceCategories(), []);

  const filtered = useMemo(
    () => filterServices(services, category, searchQuery),
    [category, searchQuery]
  );

  const hasFilters = category !== 'All' || searchQuery.trim().length > 0;

  return (
    <>
      <SEOHead
        title="Software Development Services"
        description="Explore all 9 custom software services by INTERESTING Plus: websites, SaaS portals, mobile apps, Windows desktop tools, browser automation, AI, APIs, maintenance, and UI/UX."
        pathname="/services"
      />

      <section className="bg-white border-b border-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            9 specialized services
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Find the right service by <span className="brand-gradient-text">what you want to build</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            Search by everyday business need — like &ldquo;billing&rdquo;, &ldquo;survey&rdquo;, &ldquo;WhatsApp&rdquo;, or &ldquo;offline&rdquo; — to jump straight to the matching service.
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] min-h-[55vh] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="relative w-full lg:max-w-md">
              <label htmlFor="service-search" className="sr-only">
                Search services or use cases
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. billing, CRM, survey, WhatsApp, offline..."
                className="w-full rounded-full border border-[#E6DAD2] bg-white py-2.5 pl-11 pr-9 text-sm text-[#0D0E11] placeholder:text-slate-400 focus:border-[#7C5CFA] focus:outline-none focus:ring-2 focus:ring-[#7C5CFA]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter services by category"
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {categories.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(item)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#0D0E11] text-white'
                        : 'bg-white border border-[#E6DAD2] text-[#4B505A] hover:text-[#0D0E11] hover:border-slate-400'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between text-sm text-[#4B505A]">
            <p className="tabular-nums">
              Showing <strong className="text-[#0D0E11]">{filtered.length}</strong> of {services.length} services
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearchQuery('');
                }}
                className="text-sm font-semibold text-[#6D28D9] hover:text-[#0D0E11]"
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-12 text-center">
              <h2 className="font-display text-xl font-bold text-[#0D0E11]">
                No matching service found
              </h2>
              <p className="mt-2 text-sm text-[#4B505A] max-w-md mx-auto">
                Try a broader keyword like &ldquo;app&rdquo;, &ldquo;billing&rdquo;, or &ldquo;automation&rdquo;, or clear filters to view all 9 services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 brand-pill-primary px-6 py-2.5 text-sm font-semibold"
              >
                Show all services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((service) => (
                <ServiceCard key={service.slug} service={service} highlightQuery={searchQuery} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
