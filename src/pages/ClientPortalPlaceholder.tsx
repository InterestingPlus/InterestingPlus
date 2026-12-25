import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, Milestone, Receipt } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { company } from '../utils/dataHelpers';

const UPCOMING_MODULES = [
  {
    icon: FileText,
    title: 'Digital Contracts & Scope Lock',
    description: 'Review signed project scopes, feature checklists, and revision rounds in one place.',
  },
  {
    icon: Milestone,
    title: 'Live Milestone Progress',
    description: 'Track weekly staging links, completed screens, and upcoming deliverables clearly.',
  },
  {
    icon: Receipt,
    title: 'Invoices & AMC Care Hub',
    description: 'Download GST/milestone receipts, check warranty dates, and log priority support tasks.',
  },
];

export function ClientPortalPlaceholder() {
  return (
    <>
      <SEOHead
        title="Client Portal (Coming Soon)"
        description="Upcoming private workspace for INTERESTING Plus clients: digital contracts, milestone tracking, staging links, and invoices."
        pathname="/portal"
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="rounded-3xl bg-[#0B1120] p-8 sm:p-12 text-white">
          <p className="text-sm font-medium text-sky-400">Coming soon</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl">
            Client Portal for contracts, milestones &amp; invoices
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Active clients currently receive weekly staging links and updates directly on WhatsApp and email. This dedicated self-serve workspace is prepared for our next release.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-gradient-btn inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              Message Studio for Status
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Start a New Project
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {UPCOMING_MODULES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#0B1120]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#0B1120]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
          <p className="text-sm text-slate-600 leading-relaxed">
            Already working with us? Ask on WhatsApp (<strong className="text-[#0B1120] tabular-nums">{company.contact.phoneDisplay}</strong>) for your current staging URL, latest backup link, or invoice PDF.
          </p>
        </div>
      </section>
    </>
  );
}
