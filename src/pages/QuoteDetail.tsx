import React from "react";
import { useLocation, useParams } from "wouter";
import {
  Search, Bell, ChevronRight, ArrowLeft, Clock, Copy, Printer,
  Download, Pencil, Send, MoreHorizontal, Ship, ArrowUpFromLine,
  CheckCircle2,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type ChargeRow = { description: string; unit: string; qty: number; currency: string; rate: number; amount: number; category: string };
const CHARGES: ChargeRow[] = [
  { description: "Ocean Freight – JNPT → DXB", unit: "Per container", qty: 2, currency: "USD", rate: 850, amount: 1700, category: "freight" },
  { description: "Bunker Adjustment Factor (BAF)", unit: "Per container", qty: 2, currency: "USD", rate: 120, amount: 240, category: "freight" },
  { description: "Currency Adjustment Factor (CAF)", unit: "Per container", qty: 2, currency: "USD", rate: 45, amount: 90, category: "freight" },
  { description: "Origin Terminal Handling Charge (THC)", unit: "Per container", qty: 2, currency: "USD", rate: 95, amount: 190, category: "origin" },
  { description: "Origin Documentation Fee", unit: "Per B/L", qty: 1, currency: "USD", rate: 75, amount: 75, category: "origin" },
  { description: "Seal Fee", unit: "Per container", qty: 2, currency: "USD", rate: 10, amount: 20, category: "origin" },
  { description: "Destination THC", unit: "Per container", qty: 2, currency: "USD", rate: 110, amount: 220, category: "destination" },
  { description: "Destination Documentation Fee", unit: "Per B/L", qty: 1, currency: "USD", rate: 65, amount: 65, category: "destination" },
];
const CATEGORY_LABELS: Record<string, string> = {
  freight: "Freight Charges", origin: "Origin Charges", destination: "Destination Charges",
};
const subtotal = CHARGES.reduce((s, r) => s + r.amount, 0);
const tax = Math.round(subtotal * 0.05);
const total = subtotal + tax;

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] text-neutral-400 shrink-0">{label}</span>
      <span className="text-right">{children}</span>
    </div>
  );
}

export default function QuoteDetail() {
  const [, navigate] = useLocation();
  const params = useParams() as { id: string };
  const grouped = CHARGES.reduce<Record<string, ChargeRow[]>>((acc, row) => {
    (acc[row.category] = acc[row.category] || []).push(row);
    return acc;
  }, {});

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search leads, quotes, customers…</span>
            <span className="ml-auto text-[10px] text-neutral-300 border border-neutral-200 rounded px-1">⌘K</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <button onClick={() => navigate("/quotes")} className="hover:text-neutral-600">Quotes</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">Q-{params.id || "2041"}</span>
          </div>

          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/quotes")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50">
                <ArrowLeft className="size-4 text-neutral-600" />
              </button>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-xl font-semibold text-neutral-900">QT-2024-0047</h1>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                    <Clock className="size-3" /> Sent · Awaiting Approval
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">Created 28 Apr 2025 · Valid until 12 May 2025 · by John Mehta</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Copy className="size-3.5" /> Duplicate</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Printer className="size-3.5" /> Print</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Download className="size-3.5" /> Download PDF</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Pencil className="size-3.5" /> Edit</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800"><Send className="size-3.5" /> Resend Quote</button>
              <button className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-4 text-neutral-500" /></button>
            </div>
          </div>

          <div className="flex gap-5 items-start">
            <div className="flex-1 min-w-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-900">Charges Breakdown</span>
                  <span className="text-xs text-neutral-400">All amounts in USD</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                      <tr>
                        <th className="text-left font-medium px-5 py-2.5">Description</th>
                        <th className="text-left font-medium px-3 py-2.5">Unit</th>
                        <th className="text-right font-medium px-3 py-2.5">Qty</th>
                        <th className="text-right font-medium px-3 py-2.5">Rate</th>
                        <th className="text-right font-medium px-5 py-2.5">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(grouped).map(([category, rows]) => (
                        <React.Fragment key={category}>
                          <tr className="bg-neutral-50/60"><td colSpan={5} className="px-5 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">{CATEGORY_LABELS[category]}</td></tr>
                          {rows.map((row, i) => (
                            <tr key={i} className="border-t border-neutral-100 hover:bg-neutral-50/70">
                              <td className="px-5 py-3 text-sm text-neutral-800">{row.description}</td>
                              <td className="px-3 py-3 text-xs text-neutral-500">{row.unit}</td>
                              <td className="px-3 py-3 text-xs text-right text-neutral-700">{row.qty}</td>
                              <td className="px-3 py-3 text-xs text-right text-neutral-700">{row.currency} {row.rate.toLocaleString()}</td>
                              <td className="px-5 py-3 text-sm text-right font-medium text-neutral-900">{row.currency} {row.amount.toLocaleString()}</td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-neutral-200 px-5 py-4 space-y-2">
                  <div className="flex justify-end items-center gap-8"><span className="text-xs text-neutral-500">Subtotal</span><span className="text-sm font-medium text-neutral-800 w-28 text-right">USD {subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-end items-center gap-8"><span className="text-xs text-neutral-500">IGST (5%)</span><span className="text-sm font-medium text-neutral-800 w-28 text-right">USD {tax.toLocaleString()}</span></div>
                  <div className="flex justify-end items-center gap-8 border-t border-neutral-200 pt-2 mt-2">
                    <span className="text-sm font-semibold text-neutral-900">Grand Total</span>
                    <span className="text-base font-bold text-neutral-900 w-28 text-right">USD {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Terms & Notes</span></div>
                <div className="px-5 py-4 space-y-3">
                  <div><div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">Payment Terms</div><p className="text-sm text-neutral-700">100% advance payment before cargo is loaded at origin port.</p></div>
                  <div><div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">Validity</div><p className="text-sm text-neutral-700">This quote is valid for 14 days from the date of issue (until 12 May 2025). Rates are subject to change after validity expiry.</p></div>
                  <div><div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">Notes</div><p className="text-sm text-neutral-700">Rates are basis FCL 20' GP containers. Subject to space and equipment availability. Port congestion surcharges, if any, will be extra.</p></div>
                </div>
              </div>
            </div>

            <div className="w-64 shrink-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Client</div>
                <div className="px-4 py-3 flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-bold text-neutral-600">AE</div>
                  <div>
                    <div className="text-sm font-medium text-neutral-900">ABC Exports Pvt. Ltd.</div>
                    <div className="text-[11px] text-neutral-500 mt-0.5">Rajesh Kumar · +91 98200 00001</div>
                    <div className="text-[11px] text-blue-600 mt-0.5 underline cursor-pointer">rajesh@abcexports.com</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Shipment Details</div>
                <div className="px-4 py-3 space-y-2.5">
                  <InfoRow label="Type"><span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><ArrowUpFromLine className="size-2.5" /> Export</span></InfoRow>
                  <InfoRow label="Mode"><span className="inline-flex items-center gap-1 text-xs text-blue-600"><Ship className="size-3.5" /> Sea (FCL)</span></InfoRow>
                  <InfoRow label="POL"><span className="font-mono text-xs font-semibold">JNPT, Mumbai</span></InfoRow>
                  <InfoRow label="POD"><span className="font-mono text-xs font-semibold">DXB, Dubai</span></InfoRow>
                  <InfoRow label="Commodity"><span className="text-xs text-neutral-700">Textiles / Garments</span></InfoRow>
                  <InfoRow label="Incoterms"><span className="text-xs text-neutral-700">FOB Mumbai</span></InfoRow>
                  <InfoRow label="Weight"><span className="text-xs text-neutral-700">12,400 kg</span></InfoRow>
                  <InfoRow label="Containers"><span className="text-xs text-neutral-700">2 × 20' GP</span></InfoRow>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">In-Charge</div>
                <div className="px-4 py-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-semibold text-amber-800">JM</div>
                  <div><div className="text-xs font-medium text-neutral-900">John Mehta</div><div className="text-[11px] text-neutral-500">Sales · Mumbai</div></div>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status Timeline</div>
                <div className="px-4 py-3 space-y-3">
                  {[
                    { label: "Quote Created",     date: "28 Apr 2025", done: true },
                    { label: "Sent to Client",    date: "29 Apr 2025", done: true },
                    { label: "Client Viewed",     date: "30 Apr 2025", done: true },
                    { label: "Awaiting Approval", date: "—",           done: false, active: true },
                    { label: "Approved / Booked", date: "—",           done: false },
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className={`flex size-5 shrink-0 items-center justify-center rounded-full ${step.done ? "bg-emerald-500" : step.active ? "bg-amber-400" : "bg-neutral-200"}`}>
                        {step.done ? <CheckCircle2 className="size-3 text-white" /> : step.active ? <Clock className="size-3 text-white" /> : <div className="size-2 rounded-full bg-neutral-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-xs font-medium ${step.active ? "text-amber-700" : step.done ? "text-neutral-700" : "text-neutral-400"}`}>{step.label}</div>
                        <div className="text-[10px] text-neutral-400">{step.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
