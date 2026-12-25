import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { company, services } from '../../utils/dataHelpers';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={company.logo}
                alt="INTERESTING Plus logo"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                INTERESTING <span className="text-sky-400">Plus</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              {company.tagline}
            </p>
            <a
              href={company.founderPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors"
            >
              Founder Portfolio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Services links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-sky-400 hover:text-sky-300 font-medium transition-colors">
                  View all 9 services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/work" className="text-slate-400 hover:text-white transition-colors">
                  Work &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-slate-400 hover:text-white transition-colors">
                  In-House Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About &amp; Team
                </Link>
              </li>
              <li>
                <Link to="/portal" className="text-slate-400 hover:text-white transition-colors">
                  Client Portal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Request a Free Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Contact Studio</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span className="tabular-nums">{company.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{company.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{company.location}</span>
              </li>
            </ul>
            <a
              href={company.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300 hover:bg-sky-500/20 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {company.legalName}. All rights reserved.</p>
          <p>{company.contact.workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
