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

      <section className="bg-[#FDF6F2] py-16 sm:py-22 min-h-[70vh]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] dark-cta-surface p-8 sm:p-12 text-white">
            <p className="text-xs font-bold tracking-[0.09em] uppercase text-[#C4B5FD]">
              Coming soon
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] max-w-2xl leading-[1.08]">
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
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0D0E11] hover:bg-slate-100 transition-colors"
              >
                Message Studio for Status
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.12] transition-colors"
              >
                Start a New Project
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {UPCOMING_MODULES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-[#EDE4DE] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF6F2] text-[#7C5CFA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-[#0D0E11]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B505A]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-[24px] border border-[#EDE4DE] bg-white p-6 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
            <p className="text-sm text-[#4B505A] leading-relaxed">
              Already working with us? Ask on WhatsApp (
              <strong className="text-[#0D0E11] tabular-nums">{company.contact.phoneDisplay}</strong>
              ) or email <strong className="text-[#0D0E11]">{company.contact.email}</strong> for your current staging URL, latest backup link, or invoice PDF.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
