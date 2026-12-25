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
 * Light, airy, warm-blush/peach editorial UI mockups inspired by the reference design.
 * Renders cleanly with zero external image dependencies until real screenshots are added.
 */
export function MockupCanvas({ variant, title }: MockupCanvasProps) {
  switch (variant) {
    case 'ecosystem':
      return (
        <div className="relative h-full w-full lavender-showcase-surface p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="rounded-xl border border-white bg-white p-4 shadow-[0_8px_30px_rgba(13,14,17,0.06)]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-xs">
              <span className="font-semibold text-[#0D0E11]">A.F. Infosys · Unified Core</span>
              <span className="font-mono text-[11px] text-[#7C5CFA] font-medium">4 platforms</span>
            </div>
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-slate-100 bg-[#FAF9FC] p-2.5">
                <Globe className="h-4 w-4 text-[#7C5CFA]" />
                <div className="mt-1.5 text-xs font-semibold text-[#0D0E11]">Admin CRM</div>
                <div className="text-[11px] text-slate-500">Tax &amp; payroll web</div>
              </div>
              <div className="rounded-lg border border-slate-100 bg-[#FDF6F2] p-2.5">
                <Smartphone className="h-4 w-4 text-[#EA7D6C]" />
                <div className="mt-1.5 text-xs font-semibold text-[#0D0E11]">Survey App</div>
                <div className="text-[11px] text-slate-500">Android photo sync</div>
              </div>
              <div className="rounded-lg border border-slate-100 bg-[#FDF6F2] p-2.5">
                <Workflow className="h-4 w-4 text-[#C069D9]" />
                <div className="mt-1.5 text-xs font-semibold text-[#0D0E11]">Auto Extension</div>
                <div className="text-[11px] text-slate-500">Bulk portal entry</div>
              </div>
              <div className="rounded-lg border border-slate-100 bg-[#F4FBF8] p-2.5">
                <Printer className="h-4 w-4 text-[#0D9488]" />
                <div className="mt-1.5 text-xs font-semibold text-[#0D0E11]">Tax Biller</div>
                <div className="text-[11px] text-slate-500">A4 batch print</div>
              </div>
            </div>
            <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 font-mono tabular-nums">
              <span className="flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-[#7C5CFA]" />
                MongoDB + Sheets + Drive
              </span>
              <span className="text-[#0D9488] font-medium">1 API</span>
            </div>
          </div>
        </div>
      );

    case 'dashboard':
      return (
        <div className="h-full w-full warm-showcase-surface p-5 flex items-center justify-center">
          <div className="w-full h-full rounded-xl bg-white p-4 shadow-[0_8px_28px_rgba(13,14,17,0.08)] flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-semibold text-[#0D0E11] truncate">
                {title ?? 'Operations Portal'}
              </span>
              <span className="text-[11px] text-[#7C5CFA] font-mono font-medium">Live View</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-[#FAF8FF] border border-[#EDE7FC] p-2">
                <div className="text-[10px] text-slate-500">Villages</div>
                <div className="text-sm font-bold text-[#7C5CFA] tabular-nums">48</div>
              </div>
              <div className="rounded-lg bg-[#F2FBF7] border border-[#D7F0E5] p-2">
                <div className="text-[10px] text-slate-500">Verified</div>
                <div className="text-sm font-bold text-[#0D9488] tabular-nums">92%</div>
              </div>
              <div className="rounded-lg bg-[#FDF6F2] border border-[#F6DFD2] p-2">
                <div className="text-[10px] text-slate-500">Tax Heads</div>
                <div className="text-sm font-bold text-[#EA7D6C] tabular-nums">5</div>
              </div>
            </div>
            <div className="space-y-2 flex-1 pt-1">
              {['Ward 04 Assessment', 'Surveyor Payroll Batch', 'Pending Approvals'].map(
                (row, idx) => (
                  <div key={row} className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-700 truncate">{row}</span>
                    <div className="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden shrink-0 ml-2">
                      <div
                        className={`h-full rounded-full ${
                          idx === 0
                            ? 'w-4/5 bg-[#7C5CFA]'
                            : idx === 1
                              ? 'w-full bg-[#0D9488]'
                              : 'w-2/5 bg-[#F48F78]'
                        }`}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    case 'mobile':
      return (
        <div className="h-full w-full lavender-showcase-surface p-4 flex items-center justify-center">
          <div className="w-40 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_12px_28px_rgba(13,14,17,0.08)]">
            <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-slate-200" />
            <div className="text-[11px] font-bold text-[#0D0E11]">Property Survey</div>
            <div className="text-[10px] text-slate-500 mb-2">Field Entry</div>
            <div className="space-y-1.5 mb-2.5">
              <div className="rounded-md bg-[#F8F7FC] border border-slate-100 px-2 py-1 text-[10px] text-slate-700">
                Type: Residential
              </div>
              <div className="rounded-md bg-[#F8F7FC] border border-slate-100 px-2 py-1 text-[10px] text-slate-700">
                Area: 1,240 sq ft
              </div>
              <div className="rounded-md border border-dashed border-[#B46AEF]/50 bg-[#FDF6F2] px-2 py-1.5 text-[10px] text-[#7C5CFA] text-center font-medium">
                2 photos attached
              </div>
            </div>
            <div className="rounded-full bg-[#0D0E11] py-1.5 text-center text-[10px] font-semibold text-white">
              Sync Record
            </div>
          </div>
        </div>
      );

    case 'desktop':
      return (
        <div className="h-full w-full bg-[#FDF6F2] p-4 flex items-center justify-center">
          <div className="w-full h-full rounded-xl border border-[#EDE4DE] bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="flex items-center justify-between bg-[#0D0E11] px-3 py-2 text-white">
              <span className="text-[11px] font-medium">Offline Billing &amp; Stock POS</span>
              <span className="text-[10px] text-[#F48F78] font-mono">Local SQLite</span>
            </div>
            <div className="flex-1 p-3 grid grid-cols-3 gap-2 text-[10px]">
              <div className="col-span-2 space-y-1.5">
                <div className="grid grid-cols-3 font-semibold text-slate-500 border-b border-slate-100 pb-1">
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
              <div className="rounded-lg bg-[#FDF6F2] border border-[#F0E1D8] p-2 flex flex-col justify-between">
                <div>
                  <div className="text-slate-500">Total</div>
                  <div className="text-sm font-bold text-[#0D0E11] tabular-nums">₹6,000</div>
                </div>
                <div className="rounded-full bg-[#0D0E11] text-white py-1 text-center font-medium">
                  Print
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'automation':
      return (
        <div className="h-full w-full bg-[#FFFFFF] p-5 flex flex-col justify-center gap-3 border border-slate-100">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-xl border border-[#F6DDD0] bg-[#FDF6F2] p-2.5 text-center">
              <FileSpreadsheet className="mx-auto h-4 w-4 text-[#EA7D6C]" />
              <div className="mt-1 text-[10px] font-semibold text-[#0D0E11]">Trigger</div>
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-slate-300 shrink-0" />
            <div className="flex-1 rounded-xl border border-[#E5DCFC] bg-[#F6F2FF] p-2.5 text-center">
              <Workflow className="mx-auto h-4 w-4 text-[#7C5CFA]" />
              <div className="mt-1 text-[10px] font-semibold text-[#0D0E11]">Extension</div>
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-slate-300 shrink-0" />
            <div className="flex-1 rounded-xl border border-[#D7EFE6] bg-[#F2FBF7] p-2.5 text-center">
              <Globe className="mx-auto h-4 w-4 text-[#0D9488]" />
              <div className="mt-1 text-[10px] font-semibold text-[#0D0E11]">Synced</div>
            </div>
          </div>
          <div className="rounded-lg border border-[#F6DDD0] bg-[#FDF6F2] px-3 py-2 flex items-center justify-between text-[11px] font-mono tabular-nums">
            <span className="text-[#EA7D6C] font-semibold">Auto-entry live</span>
            <span className="text-slate-600">Zero typos</span>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="h-full w-full lavender-showcase-surface p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#7C5CFA]">
            <Sparkles className="h-4 w-4" />
            <span>Assistant &amp; PDF Extractor</span>
          </div>
          <div className="space-y-2 my-2">
            <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#0D0E11] px-3 py-2 text-[11px] text-white">
              Extract GST total and vendor from this bill PDF.
            </div>
            <div className="mr-auto max-w-[88%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-3 py-2 text-[11px] text-[#0D0E11] font-mono tabular-nums shadow-xs">
              Invoice #412 · Total ₹14,850 · GST 18%
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
            <MessageSquare className="h-3 w-3 text-[#7C5CFA]" />
            <span>Grounded on your data · WhatsApp handoff</span>
          </div>
        </div>
      );

    case 'website':
      return (
        <div className="h-full w-full warm-showcase-surface p-4 flex items-center justify-center">
          <div className="w-full h-full rounded-xl bg-white shadow-sm overflow-hidden flex flex-col border border-white">
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100">
              <div className="h-2 w-16 rounded-full bg-[#0D0E11]" />
              <div className="flex gap-2 items-center">
                <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                <div className="h-3.5 w-12 rounded-full bg-[#0D0E11]" />
              </div>
            </div>
            <div className="flex-1 p-3 flex flex-col justify-between bg-[#FFFDFC]">
              <div className="space-y-1.5">
                <div className="h-2.5 w-3/4 rounded-full bg-[#0D0E11]" />
                <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-[#7C5CFA] to-[#F48F78]" />
                <div className="h-1.5 w-1/2 rounded-full bg-slate-200" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 rounded-lg border border-slate-100 bg-[#FDF6F2]" />
                <div className="h-10 rounded-lg border border-slate-100 bg-[#F5F1FF]" />
                <div className="h-10 rounded-lg border border-slate-100 bg-[#F2FBF7]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'backend':
      return (
        <div className="h-full w-full bg-[#0C1829] p-5 flex flex-col justify-center gap-2.5 text-white font-mono text-[11px]">
          <div className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 flex items-center justify-between">
            <span>POST /api/v1/records</span>
            <span className="text-[#C4B5FD]">JWT Auth</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 flex items-center justify-between">
            <span>MongoDB Primary Store</span>
            <span className="text-[#6EE7B7]">Synced</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 flex items-center justify-between">
            <span>Sheets &amp; Drive Mirror</span>
            <span className="text-[#F48F78]">Low Cost</span>
          </div>
        </div>
      );

    case 'maintenance':
      return (
        <div className="h-full w-full bg-[#FDF6F2] p-4 flex flex-col justify-center gap-2.5">
          {[
            'Bug diagnosis & crash fixes',
            'Core Web Vitals & SEO setup',
            'Scheduled monthly backups',
          ].map((line) => (
            <div
              key={line}
              className="flex items-center gap-2.5 rounded-xl border border-[#EDE4DE] bg-white px-3 py-2.5 text-xs font-medium text-[#0D0E11] shadow-2xs"
            >
              <ShieldCheck className="h-4 w-4 text-[#0D9488] shrink-0" />
              <span>{line}</span>
            </div>
          ))}
        </div>
      );

    case 'design':
    case 'plusfolio':
      return (
        <div className="h-full w-full warm-showcase-surface p-5 flex items-center justify-center">
          <div className="w-full h-full rounded-xl bg-white p-4 shadow-[0_10px_28px_rgba(13,14,17,0.08)] flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#7C5CFA] to-[#F48F78] flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0D0E11]">PlusFolio</div>
                <div className="text-[11px] text-slate-500">Digital identity platform</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 my-2">
              <div className="rounded-lg bg-[#F6F2FF] p-2.5">
                <div className="h-1.5 w-12 rounded-full bg-[#7C5CFA] mb-1.5" />
                <div className="h-1.5 w-16 rounded-full bg-slate-200" />
              </div>
              <div className="rounded-lg bg-[#FDF6F2] p-2.5">
                <div className="h-1.5 w-12 rounded-full bg-[#F48F78] mb-1.5" />
                <div className="h-1.5 w-14 rounded-full bg-slate-200" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>JSON-driven blocks</span>
              <span className="text-[#0D9488] font-semibold">Live · SEO Ready</span>
            </div>
          </div>
        </div>
      );

    case 'mrdarji':
    case 'boutique':
      return (
        <div className="h-full w-full lavender-showcase-surface p-5 flex items-center justify-center">
          <div className="w-full h-full rounded-xl border border-slate-100 bg-white p-4 flex flex-col justify-between shadow-[0_10px_28px_rgba(13,14,17,0.06)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scissors className="h-4 w-4 text-[#EA7D6C]" />
                <span className="text-xs font-bold text-[#0D0E11]">Mr. Darji Desk</span>
              </div>
              <span className="text-[10px] font-mono text-[#7C5CFA] font-medium">Order #108</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono tabular-nums">
              <div className="rounded-lg bg-[#FDF6F2] p-2 text-center">
                <div className="text-slate-500">Chest</div>
                <div className="font-bold text-[#0D0E11]">40 in</div>
              </div>
              <div className="rounded-lg bg-[#F6F2FF] p-2 text-center">
                <div className="text-slate-500">Sleeve</div>
                <div className="font-bold text-[#0D0E11]">24.5 in</div>
              </div>
              <div className="rounded-lg bg-[#F2FBF7] p-2 text-center">
                <div className="text-slate-500">Length</div>
                <div className="font-bold text-[#0D0E11]">29 in</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-100">
              <span className="flex items-center gap-1 text-[#0D9488] font-semibold">
                <Check className="h-3.5 w-3.5" /> Ready Friday
              </span>
              <span className="font-bold text-[#0D0E11] tabular-nums">Bal: ₹650</span>
            </div>
          </div>
        </div>
      );
  }
}
