import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { company, services } from '../../utils/dataHelpers';
import { PWAInstallButton } from './PWAInstallButton';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0C1829] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src={company.logo}
                alt="INTERESTING Plus logo"
                className="h-8 w-8 rounded-lg object-cover"
              />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                INTERESTING <span className="text-[#B48CF6]">Plus</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              {company.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={company.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#F48F78] transition-colors"
              >
                Founder Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <PWAInstallButton tone="dark" />
            </div>
          </div>

          {/* Services links */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-wider text-slate-400 mb-4">
              SERVICES
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-[#F48F78] hover:text-white font-medium transition-colors">
                  View all 9 services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-wider text-slate-400 mb-4">
              COMPANY
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/work" className="text-slate-300 hover:text-white transition-colors">
                  Work &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-300 hover:text-white transition-colors">
                  In-House Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white transition-colors">
                  About &amp; Team
                </Link>
              </li>
              <li>
                <Link href="/portal" className="text-slate-300 hover:text-white transition-colors">
                  Client Portal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Request a Free Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-wider text-slate-400 mb-4">
              CONTACT
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="flex items-start gap-2.5 text-slate-200 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#B48CF6] shrink-0 mt-0.5" />
                  <span className="tabular-nums">{company.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="flex items-start gap-2.5 text-slate-200 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#F48F78] shrink-0 mt-0.5" />
                  <span>{company.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{company.location}</span>
              </li>
            </ul>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-5 py-2 text-xs font-semibold text-white hover:bg-white/[0.12] transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {company.legalName}. All rights reserved.</p>
          <p>{company.contact.workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
