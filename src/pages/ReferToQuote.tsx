import { useLocation, useParams } from "wouter";
import { Search, Bell, ChevronRight, ArrowLeft, Ship, Plane, ArrowUpFromLine, Plus, Trash2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const INPUT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 w-full";
const SELECT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:outline-none w-full appearance-none";

const SAMPLE_CHARGES = [
  { description: "Ocean Freight", unit: "Per container", qty: 2, currency: "USD", rate: 850 },
  { description: "Origin THC", unit: "Per container", qty: 2, currency: "USD", rate: 95 },
  { description: "Origin Documentation", unit: "Per B/L", qty: 1, currency: "USD", rate: 75 },
];

export default function ReferToQuote() {
  const [, navigate] = useLocation();
  const params = useParams() as { id: string };

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search leads, quotes, customers…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <button onClick={() => navigate("/leads")} className="hover:text-neutral-600">Leads</button>
            <ChevronRight className="size-3" />
            <button onClick={() => navigate(`/leads/${params.id}`)} className="hover:text-neutral-600">Lead Detail</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">Refer to Quote</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate(`/leads/${params.id}`)} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <div>
                <h1 className="text-xl font-semibold text-neutral-900">Create Quote from Lead</h1>
                <p className="text-xs text-neutral-500 mt-0.5">Lead data pre-filled · ABC Exports Pvt. Ltd.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => navigate(`/leads/${params.id}`)} className="h-8 px-4 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button className="h-8 px-4 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50">Save Draft</button>
              <button onClick={() => navigate("/quotes")} className="h-8 px-4 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800">Create & Send Quote</button>
            </div>
          </div>

          {/* Pre-filled notice */}
          <div className="max-w-3xl mb-4 flex items-center gap-2.5 p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-700">
            <ArrowUpFromLine className="size-4 shrink-0" />
            <span>Shipment details have been pre-filled from Lead <strong>{params.id}</strong>. Review and adjust as needed before sending.</span>
          </div>

          <div className="max-w-3xl space-y-5">
            {/* Client (read-only) */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-neutral-900">Client (from Lead)</span>
                <span className="text-[10px] text-neutral-400 bg-neutral-100 rounded-md px-2 py-0.5">Pre-filled</span>
              </div>
              <div className="px-5 py-4 grid grid-cols-2 gap-4">
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Company</label><div className="h-9 flex items-center rounded-lg border border-neutral-100 bg-neutral-50 px-3 text-sm text-neutral-800 font-medium">ABC Exports Pvt. Ltd.</div></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Contact</label><div className="h-9 flex items-center rounded-lg border border-neutral-100 bg-neutral-50 px-3 text-sm text-neutral-800">Rajesh Kumar</div></div>
              </div>
            </div>

            {/* Shipment from lead */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-neutral-900">Shipment Details (from Lead)</span>
                <span className="text-[10px] text-neutral-400 bg-neutral-100 rounded-md px-2 py-0.5">Pre-filled · Editable</span>
              </div>
              <div className="px-5 py-5 grid grid-cols-2 gap-4">
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Type</label><div className="h-9 flex items-center gap-2 rounded-lg border border-neutral-100 bg-neutral-50 px-3 text-sm text-emerald-700"><ArrowUpFromLine className="size-3.5" /> Export</div></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Mode</label><div className="h-9 flex items-center gap-2 rounded-lg border border-neutral-100 bg-neutral-50 px-3 text-sm text-blue-700"><Ship className="size-3.5" /> Sea (FCL)</div></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">POL</label><input className={INPUT} defaultValue="JNPT, Mumbai" /></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">POD</label><input className={INPUT} defaultValue="DXB, Dubai" /></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Commodity</label><input className={INPUT} defaultValue="Textiles" /></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Container</label><select className={SELECT} defaultValue="2x20GP"><option value="2x20GP">2 × 20' GP</option><option>1 × 40' GP</option><option>1 × 40' HC</option></select></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Incoterms</label><select className={SELECT}><option>FOB</option><option>CIF</option><option>CFR</option></select></div>
                <div className="space-y-1"><label className="text-xs font-medium text-neutral-500">Valid Until</label><input type="date" className={INPUT} /></div>
              </div>
            </div>

            {/* Charges */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-neutral-900">Charges</span>
                <button className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-800"><Plus className="size-3.5" /> Add Charge</button>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                  <tr>
                    <th className="text-left font-medium px-5 py-2.5">Description</th>
                    <th className="text-left font-medium px-3 py-2.5">Unit</th>
                    <th className="text-right font-medium px-3 py-2.5">Qty</th>
                    <th className="text-right font-medium px-3 py-2.5">Rate</th>
                    <th className="text-right font-medium px-5 py-2.5">Amount</th>
                    <th className="w-10 px-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {SAMPLE_CHARGES.map((row, i) => (
                    <tr key={i} className="hover:bg-neutral-50/50">
                      <td className="px-5 py-2"><input className="w-full text-sm text-neutral-800 bg-transparent outline-none" defaultValue={row.description} /></td>
                      <td className="px-3 py-2"><input className="w-full text-xs text-neutral-500 bg-transparent outline-none" defaultValue={row.unit} /></td>
                      <td className="px-3 py-2 text-right"><input className="w-12 text-xs text-right bg-transparent outline-none" defaultValue={row.qty} /></td>
                      <td className="px-3 py-2 text-right"><input className="w-20 text-xs text-right bg-transparent outline-none" defaultValue={`USD ${row.rate}`} /></td>
                      <td className="px-5 py-2 text-right text-sm font-medium text-neutral-900">USD {(row.qty * row.rate).toLocaleString()}</td>
                      <td className="px-3 py-2 text-center"><button className="text-neutral-300 hover:text-red-500"><Trash2 className="size-3.5" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="border-t border-neutral-200 px-5 py-3 flex justify-end gap-8">
                <span className="text-xs text-neutral-500">Total</span>
                <span className="text-sm font-bold text-neutral-900">USD {SAMPLE_CHARGES.reduce((s, r) => s + r.qty * r.rate, 0).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pb-8">
              <button onClick={() => navigate(`/leads/${params.id}`)} className="h-9 px-5 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button className="h-9 px-5 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:bg-neutral-50">Save Draft</button>
              <button onClick={() => navigate("/quotes")} className="h-9 px-5 rounded-lg bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800">Create & Send Quote</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
