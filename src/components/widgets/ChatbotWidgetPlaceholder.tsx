'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Compass, MessageCircle, PhoneCall, X } from 'lucide-react';
import { company } from '../../utils/dataHelpers';

/**
 * Modular floating quick-action assistant mount point styled to match the reference
 * sleek black floating action pill. Ready for future AI/LLM chat API integration.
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
            className="w-[300px] sm:w-[320px] rounded-2xl border border-[#EFE4DD] bg-white shadow-2xl overflow-hidden"
          >
            <div className="bg-[#0C1829] px-4 py-3.5 text-white flex items-center justify-between">
              <div>
                <h2 className="font-display text-sm font-bold">Quick Project Help</h2>
                <p className="text-xs text-slate-300 mt-0.5">{company.contact.responseTime}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick help menu"
                className="rounded-full p-1 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3.5 space-y-2">
              <a
                href={company.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-[#7C5CFA]/50 hover:bg-[#FDF6F2]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF6F2] text-[#0D0E11]">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0D0E11]">WhatsApp Direct</div>
                    <div className="text-xs text-slate-500">Fastest way to share your idea</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </a>

              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-[#7C5CFA]/50 hover:bg-[#FDF6F2]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1FF] text-[#6D28D9]">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0D0E11]">Request Free Quote</div>
                    <div className="text-xs text-slate-500">Get milestone timeline &amp; price</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-[#7C5CFA]/50 hover:bg-[#FDF6F2]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0D0E11]">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0D0E11]">Explore Services</div>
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
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0D0E11] px-4 text-sm font-semibold text-white shadow-xl ring-1 ring-white/10 transition-transform hover:scale-[1.03] hover:bg-[#23262E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFA]"
      >
        {open ? (
          <>
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Ask Studio</span>
          </>
        )}
      </button>
    </div>
  );
}
