'use client';

import { useMemo, useState } from 'react';
import { ClientProofCard, WorkSampleCard } from './WorkCard';
import { filterWorkItems, services } from '@/utils/dataHelpers';

type WorkTab = 'all' | 'case-studies' | 'samples';

export function WorkLibrary() {
  const [activeTab, setActiveTab] = useState<WorkTab>('all');
  const [serviceFilter, setServiceFilter] = useState('all');

  const { proofs, samples } = useMemo(
    () => filterWorkItems(activeTab, serviceFilter),
    [activeTab, serviceFilter]
  );

  const totalCount = proofs.length + samples.length;

  return (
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
  );
}
