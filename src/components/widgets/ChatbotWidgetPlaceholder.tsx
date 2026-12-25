import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Compass, MessageCircle, PhoneCall, X } from 'lucide-react';
import { company } from '../../utils/dataHelpers';

/**
 * Modular floating quick-action assistant mount point.
 * Currently renders direct actions (WhatsApp, Quote Form, Services).
 * Future AI/LLM chat endpoint can be wired into this drawer without changing page layouts.
 */
export function ChatbotWidgetPlaceholder() {
  const [open, setOpen] = useState(false);

  if (!company.features.enableChatbot) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Quick help menu"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[300px] sm:w-[320px] rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden"
          >
            <div className="bg-[#0B1120] px-4 py-3.5 text-white flex items-center justify-between">
              <div>
                <h2 className="font-display text-sm font-bold">Quick Project Help</h2>
                <p className="text-xs text-slate-300 mt-0.5">{company.contact.responseTime}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick help menu"
                className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3.5 space-y-2">
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-[#0D9488] hover:bg-teal-50/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-[#0D9488]">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0B1120]">WhatsApp Direct</div>
                    <div className="text-xs text-slate-500">Fastest way to share your idea</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </a>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-[#0EA5E9] hover:bg-sky-50/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-[#0284C7]">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0B1120]">Request Free Quote</div>
                    <div className="text-xs text-slate-500">Get milestone timeline &amp; price</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-[#0B1120]">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0B1120]">Explore Services</div>
                    <div className="text-xs text-slate-500">Browse all 9 software solutions</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick help menu' : 'Open quick help menu'}
        className="inline-flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#0B1120] text-white shadow-lg ring-1 ring-white/15 transition-transform hover:scale-105 hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
