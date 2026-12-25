import { useMemo, useState } from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { ClientProofCard, WorkSampleCard } from '../components/work/WorkCard';
import { filterWorkItems, services } from '../utils/dataHelpers';

type WorkTab = 'all' | 'case-studies' | 'samples';

export function WorkPage() {
  const [activeTab, setActiveTab] = useState<WorkTab>('all');
  const [serviceFilter, setServiceFilter] = useState('all');

  const { proofs, samples } = useMemo(
    () => filterWorkItems(activeTab, serviceFilter),
    [activeTab, serviceFilter]
  );

  const totalCount = proofs.length + samples.length;

  return (
    <>
      <SEOHead
        title="Work Samples & Client Case Studies"
        description="Browse real client projects and UI/demo work samples built by INTERESTING Plus across web apps, mobile apps, desktop software, and browser automation."
        pathname="/work"
      />

      <section className="bg-[#0B1120] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-sky-400">Work hub</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Real client systems and reusable UI samples
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Inspect end-to-end architecture flows from shipped projects alongside clean interface samples mapped to each service.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
          <div
            role="tablist"
            aria-label="Filter work by type"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start"
          >
            {[
              { id: 'all' as WorkTab, label: 'All Work' },
              { id: 'case-studies' as WorkTab, label: 'Client Case Studies' },
              { id: 'samples' as WorkTab, label: 'UI & Work Samples' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#0B1120] text-white'
                    : 'text-slate-600 hover:text-[#0B1120]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="work-service-filter" className="text-sm font-medium text-slate-600 whitespace-nowrap">
              Service:
            </label>
            <select
              id="work-service-filter"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#0B1120] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
            >
              <option value="all">All Services</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        {totalCount === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <h2 className="font-display text-xl font-bold text-[#0B1120]">
              No items match this filter yet
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Try switching to &ldquo;All Work&rdquo; or clearing the service filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setServiceFilter('all');
              }}
              className="mt-5 rounded-lg bg-[#0B1120] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E293B]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {proofs.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] mb-5">
                  Client Case Studies
                </h2>
                <div className="space-y-6">
                  {proofs.map((proof) => (
                    <ClientProofCard key={proof.slug} proof={proof} />
                  ))}
                </div>
              </div>
            )}

            {samples.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] mb-5">
                  UI &amp; Demo Work Samples
                </h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {samples.map((sample) => (
                    <WorkSampleCard key={sample.id} sample={sample} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
