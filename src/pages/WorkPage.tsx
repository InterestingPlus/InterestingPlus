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

      <section className="bg-white border-b border-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.09em] uppercase brand-gradient-kicker">
            Work hub
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0D0E11] max-w-3xl leading-[1.08]">
            Real client systems &amp; <span className="brand-gradient-text">reusable UI samples</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B505A] max-w-2xl leading-relaxed">
            Inspect end-to-end architecture flows from shipped projects alongside clean interface samples mapped to each service.
          </p>
        </div>
      </section>

      <section className="bg-[#FDF6F2] min-h-[55vh] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
            <div
              role="tablist"
              aria-label="Filter work by type"
              className="inline-flex items-center gap-1 rounded-full border border-[#E6DAD2] bg-white p-1 self-start"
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
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#0D0E11] text-white'
                      : 'text-[#4B505A] hover:text-[#0D0E11]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="work-service-filter"
                className="text-sm font-medium text-[#4B505A] whitespace-nowrap"
              >
                Service:
              </label>
              <select
                id="work-service-filter"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="rounded-full border border-[#E6DAD2] bg-white px-4 py-2 text-sm text-[#0D0E11] focus:border-[#7C5CFA] focus:outline-none focus:ring-2 focus:ring-[#7C5CFA]/15"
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
            <div className="rounded-[24px] border border-[#EDE4DE] bg-white p-12 text-center">
              <h2 className="font-display text-xl font-bold text-[#0D0E11]">
                No items match this filter yet
              </h2>
              <p className="mt-2 text-sm text-[#4B505A]">
                Try switching to &ldquo;All Work&rdquo; or clearing the service filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setServiceFilter('all');
                }}
                className="mt-5 brand-pill-primary px-6 py-2.5 text-sm font-semibold"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {proofs.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0D0E11] mb-5">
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
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0D0E11] mb-5">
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
        </div>
      </section>
    </>
  );
}
