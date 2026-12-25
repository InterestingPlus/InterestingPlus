import {
  ArrowRight,
  Check,
  Database,
  FileSpreadsheet,
  Globe,
  MessageSquare,
  Printer,
  Scissors,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
  Workflow,
} from 'lucide-react';
import type { MockupVariant } from '../../types/data';

interface MockupCanvasProps {
  variant: MockupVariant;
  title?: string;
}

/**
 * Purpose-built visual UI mockup previews for every service, work sample, and product slot.
 * Renders cleanly with zero external image dependencies until real screenshots are supplied in JSON.
 */
export function MockupCanvas({ variant, title }: MockupCanvasProps) {
  switch (variant) {
    case 'ecosystem':
      return (
        <div className="relative h-full w-full bg-[#0B1120] p-5 text-white overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#0EA5E9]/15 blur-2xl" aria-hidden="true" />
          <div className="absolute -left-10 -bottom-10 h-44 w-44 rounded-full bg-[#F43F5E]/10 blur-2xl" aria-hidden="true" />
          <div className="relative flex items-center justify-between text-xs text-slate-300">
            <span className="font-medium text-white">Unified GovTech Core</span>
            <span className="font-mono text-[11px] text-sky-300">4 platforms synced</span>
          </div>
          <div className="relative my-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <Globe className="h-4 w-4 text-sky-400" />
              <div className="mt-2 text-xs font-semibold text-white">Admin CRM</div>
              <div className="text-[11px] text-slate-400">Tax &amp; payroll web app</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <Smartphone className="h-4 w-4 text-teal-400" />
              <div className="mt-2 text-xs font-semibold text-white">Survey App</div>
              <div className="text-[11px] text-slate-400">Android photo capture</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <Workflow className="h-4 w-4 text-rose-400" />
              <div className="mt-2 text-xs font-semibold text-white">Auto Extension</div>
              <div className="text-[11px] text-slate-400">Bulk portal entry</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <Printer className="h-4 w-4 text-sky-300" />
              <div className="mt-2 text-xs font-semibold text-white">Tax Biller</div>
              <div className="text-[11px] text-slate-400">A4 batch bill print</div>
            </div>
          </div>
          <div className="relative flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-300 font-mono tabular-nums">
            <span className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-teal-400" />
              MongoDB + Sheets + Drive
            </span>
            <span className="text-teal-300">1 shared API</span>
          </div>
        </div>
      );

    case 'dashboard':
      return (
        <div className="h-full w-full bg-[#0F172A] p-4 flex flex-col gap-3 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-xs font-semibold text-white truncate">{title ?? 'Operations Portal'}</span>
            <span className="text-[11px] text-sky-300 font-mono tabular-nums">Q4 View</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md bg-white/[0.06] p-2.5">
              <div className="text-[10px] text-slate-400">Villages</div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-white">48</div>
            </div>
            <div className="rounded-md bg-white/[0.06] p-2.5">
              <div className="text-[10px] text-slate-400">Verified</div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-teal-300">92%</div>
            </div>
            <div className="rounded-md bg-white/[0.06] p-2.5">
              <div className="text-[10px] text-slate-400">Tax Heads</div>
              <div className="mt-0.5 text-sm font-bold tabular-nums text-sky-300">5</div>
            </div>
          </div>
          <div className="flex-1 rounded-md border border-white/10 bg-white/[0.03] p-2.5 space-y-2">
            {['Ward 04 Assessment', 'Surveyor Payroll Batch', 'Pending Approvals'].map((row, idx) => (
              <div key={row} className="flex items-center justify-between text-[11px]">
                <span className="text-slate-200 truncate">{row}</span>
                <div className="w-20 h-1.5 rounded-full bg-white/10 overflow-hidden shrink-0 ml-2">
                  <div
                    className={`h-full rounded-full ${idx === 0 ? 'w-4/5 bg-sky-400' : idx === 1 ? 'w-full bg-teal-400' : 'w-2/5 bg-rose-400'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'mobile':
      return (
        <div className="h-full w-full bg-gradient-to-br from-[#0B1120] via-[#12203A] to-[#0F2933] p-4 flex items-center justify-center">
          <div className="w-40 rounded-2xl border border-white/15 bg-[#0B1120] p-3 shadow-lg text-white">
            <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-white/20" />
            <div className="text-[11px] font-semibold">Property Survey</div>
            <div className="text-[10px] text-slate-400 mb-2.5">Field Entry Form</div>
            <div className="space-y-1.5 mb-2.5">
              <div className="rounded bg-white/10 px-2 py-1.5 text-[10px] text-slate-200">Category: Residential</div>
              <div className="rounded bg-white/10 px-2 py-1.5 text-[10px] text-slate-200">Area: 1,240 sq ft</div>
              <div className="rounded border border-dashed border-sky-400/50 bg-sky-500/10 px-2 py-2 text-[10px] text-sky-200 text-center">
                2 site photos attached
              </div>
            </div>
            <div className="rounded-md bg-gradient-to-r from-[#0EA5E9] to-[#0D9488] py-1.5 text-center text-[10px] font-semibold">
              Sync to Server
            </div>
          </div>
        </div>
      );

    case 'desktop':
      return (
        <div className="h-full w-full bg-[#E2E8F0] p-4 flex items-center justify-center">
          <div className="w-full h-full rounded-lg border border-slate-300 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="flex items-center justify-between bg-[#0B1120] px-3 py-2 text-white">
              <span className="text-[11px] font-medium">Offline Billing &amp; Stock POS</span>
              <span className="text-[10px] text-teal-300 font-mono">Local SQLite</span>
            </div>
            <div className="flex-1 p-3 grid grid-cols-3 gap-2 text-[10px]">
              <div className="col-span-2 space-y-1.5">
                <div className="grid grid-cols-3 font-semibold text-slate-500 border-b border-slate-200 pb-1">
                  <span>Item</span>
                  <span className="text-right">Qty</span>
                  <span className="text-right">Amount</span>
                </div>
                <div className="grid grid-cols-3 text-slate-800 tabular-nums">
                  <span>Steel Pipe 2m</span>
                  <span className="text-right">14</span>
                  <span className="text-right">₹4,200</span>
                </div>
                <div className="grid grid-cols-3 text-slate-800 tabular-nums">
                  <span>Valve Kit A</span>
                  <span className="text-right">6</span>
                  <span className="text-right">₹1,800</span>
                </div>
              </div>
              <div className="rounded bg-slate-50 border border-slate-200 p-2 flex flex-col justify-between">
                <div>
                  <div className="text-slate-500">Total</div>
                  <div className="text-sm font-bold text-slate-900 tabular-nums">₹6,000</div>
                </div>
                <div className="rounded bg-[#0B1120] text-white py-1 text-center font-medium">Print Bill</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'automation':
      return (
        <div className="h-full w-full bg-[#0B1120] p-5 flex flex-col justify-center gap-3 text-white">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.05] p-2.5 text-center">
              <FileSpreadsheet className="mx-auto h-4 w-4 text-teal-400" />
              <div className="mt-1 text-[10px] font-medium">Server Queue</div>
            </div>
            <ArrowRight className="h-4 w-4 text-sky-400 shrink-0" />
            <div className="flex-1 rounded-lg border border-sky-400/40 bg-sky-500/15 p-2.5 text-center">
              <Workflow className="mx-auto h-4 w-4 text-sky-300" />
              <div className="mt-1 text-[10px] font-medium">MV3 Extension</div>
            </div>
            <ArrowRight className="h-4 w-4 text-rose-400 shrink-0" />
            <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.05] p-2.5 text-center">
              <Globe className="mx-auto h-4 w-4 text-rose-300" />
              <div className="mt-1 text-[10px] font-medium">Portal Form</div>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 flex items-center justify-between text-[11px] font-mono tabular-nums">
            <span className="text-slate-300">Auto-filled rows</span>
            <span className="text-teal-300">Zero manual typos</span>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="h-full w-full bg-gradient-to-br from-[#0B1120] to-[#17253B] p-4 flex flex-col justify-between text-white">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
            <Sparkles className="h-4 w-4" />
            <span>Assistant &amp; Document Parser</span>
          </div>
          <div className="space-y-2 my-2">
            <div className="ml-auto max-w-[82%] rounded-xl rounded-tr-sm bg-[#0EA5E9] px-3 py-2 text-[11px] text-white">
              Extract GST total and vendor from this bill PDF.
            </div>
            <div className="mr-auto max-w-[88%] rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.07] px-3 py-2 text-[11px] text-slate-200 font-mono tabular-nums">
              Invoice #412 · Total ₹14,850 · GST 18%
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
            <MessageSquare className="h-3 w-3 text-teal-400" />
            <span>Grounded on your data · WhatsApp handoff</span>
          </div>
        </div>
      );

    case 'website':
      return (
        <div className="h-full w-full bg-slate-100 p-4 flex items-center justify-center">
          <div className="w-full h-full rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100">
              <div className="h-2 w-16 rounded bg-slate-900" />
              <div className="flex gap-2">
                <div className="h-1.5 w-8 rounded bg-slate-300" />
                <div className="h-1.5 w-8 rounded bg-slate-300" />
                <div className="h-3 w-12 rounded bg-[#0EA5E9]" />
              </div>
            </div>
            <div className="flex-1 p-3 flex flex-col justify-between bg-gradient-to-br from-slate-50 to-sky-50/40">
              <div className="space-y-1.5">
                <div className="h-2.5 w-3/4 rounded bg-slate-900" />
                <div className="h-2 w-2/3 rounded bg-slate-400" />
                <div className="h-2 w-1/2 rounded bg-slate-300" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 rounded border border-slate-200 bg-white" />
                <div className="h-10 rounded border border-slate-200 bg-white" />
                <div className="h-10 rounded border border-slate-200 bg-white" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'backend':
      return (
        <div className="h-full w-full bg-[#0B1120] p-5 flex flex-col justify-center gap-2.5 text-white font-mono text-[11px]">
          <div className="rounded border border-sky-400/30 bg-sky-500/10 px-3 py-2 flex items-center justify-between">
            <span>POST /api/v1/records</span>
            <span className="text-sky-300">JWT Auth</span>
          </div>
          <div className="rounded border border-teal-400/30 bg-teal-500/10 px-3 py-2 flex items-center justify-between">
            <span>MongoDB Primary Store</span>
            <span className="text-teal-300">Synced</span>
          </div>
          <div className="rounded border border-white/10 bg-white/[0.04] px-3 py-2 flex items-center justify-between">
            <span>Sheets &amp; Drive Mirror</span>
            <span className="text-rose-300">Low Cost</span>
          </div>
        </div>
      );

    case 'maintenance':
      return (
        <div className="h-full w-full bg-[#F1F5F9] p-4 flex flex-col justify-center gap-2.5">
          {[
            'Bug diagnosis & crash fixes',
            'Core Web Vitals & SEO setup',
            'Scheduled monthly backups',
          ].map((line) => (
            <div
              key={line}
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-800"
            >
              <ShieldCheck className="h-4 w-4 text-teal-600 shrink-0" />
              <span>{line}</span>
            </div>
          ))}
        </div>
      );

    case 'design':
    case 'plusfolio':
      return (
        <div className="h-full w-full bg-gradient-to-br from-[#0B1120] via-[#131F35] to-[#1F243B] p-4 flex items-center justify-center">
          <div className="w-full h-full rounded-lg border border-white/10 bg-white/[0.04] p-3.5 flex flex-col justify-between text-white">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#0EA5E9] to-[#F43F5E] flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold">PlusFolio</div>
                <div className="text-[10px] text-slate-300">Structured digital identity</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md bg-white/[0.07] p-2">
                <div className="h-1.5 w-12 rounded bg-sky-400 mb-1.5" />
                <div className="h-1.5 w-16 rounded bg-white/30" />
              </div>
              <div className="rounded-md bg-white/[0.07] p-2">
                <div className="h-1.5 w-12 rounded bg-rose-400 mb-1.5" />
                <div className="h-1.5 w-14 rounded bg-white/30" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-300">
              <span>JSON-driven blocks</span>
              <span className="text-teal-300">Fast &amp; SEO ready</span>
            </div>
          </div>
        </div>
      );

    case 'mrdarji':
    case 'boutique':
      return (
        <div className="h-full w-full bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] p-4 flex items-center justify-center">
          <div className="w-full h-full rounded-lg border border-slate-200 bg-white p-3.5 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scissors className="h-4 w-4 text-[#F43F5E]" />
                <span className="text-xs font-bold text-[#0B1120]">Mr. Darji Desk</span>
              </div>
              <span className="text-[10px] font-mono text-teal-700">Order #108</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono tabular-nums">
              <div className="rounded bg-slate-50 border border-slate-200 p-1.5 text-center">
                <div className="text-slate-500">Chest</div>
                <div className="font-semibold text-slate-900">40 in</div>
              </div>
              <div className="rounded bg-slate-50 border border-slate-200 p-1.5 text-center">
                <div className="text-slate-500">Sleeve</div>
                <div className="font-semibold text-slate-900">24.5 in</div>
              </div>
              <div className="rounded bg-slate-50 border border-slate-200 p-1.5 text-center">
                <div className="text-slate-500">Length</div>
                <div className="font-semibold text-slate-900">29 in</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
              <span className="flex items-center gap-1 text-teal-700 font-medium">
                <Check className="h-3.5 w-3.5" /> Ready Friday
              </span>
              <span className="font-semibold text-slate-900 tabular-nums">Bal: ₹650</span>
            </div>
          </div>
        </div>
      );
  }
}
