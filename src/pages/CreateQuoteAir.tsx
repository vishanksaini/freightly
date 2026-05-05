import { useLocation } from "wouter";
import { Search, Bell, ChevronRight, ArrowLeft, Plane, Ship, Plus, Trash2, ArrowUpFromLine, ArrowDownToLine } from "lucide-react";
import Sidebar from "@/components/Sidebar";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-neutral-700">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>
      {children}
    </div>
  );
}
const INPUT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 w-full";
const SELECT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:outline-none w-full appearance-none";

const AIR_CHARGES = [
  { description: "Air Freight (per kg)", unit: "Per kg", qty: 620, currency: "USD", rate: 2.8 },
  { description: "Fuel Surcharge (FSC)", unit: "Per kg", qty: 620, currency: "USD", rate: 0.55 },
  { description: "Security Surcharge (SSC)", unit: "Per kg", qty: 620, currency: "USD", rate: 0.15 },
  { description: "Airport Handling (Origin)", unit: "Per AWB", qty: 1, currency: "USD", rate: 75 },
];

export default function CreateQuoteAir() {
  const [, navigate] = useLocation();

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
            <button onClick={() => navigate("/quotes")} className="hover:text-neutral-600">Quotes</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">New Air Quote</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/quotes")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <div>
                <h1 className="text-xl font-semibold text-neutral-900">Create Air Freight Quote</h1>
                <p className="text-xs text-neutral-500 mt-0.5">Air Freight · AWB</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => navigate("/quotes/new")} className="h-8 px-4 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50 flex items-center gap-1.5"><Ship className="size-3.5" /> Switch to Sea</button>
              <button onClick={() => navigate("/quotes")} className="h-8 px-4 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50">Save Draft</button>
              <button className="h-8 px-4 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800">Save & Send</button>
            </div>
          </div>

          <div className="flex gap-5 items-start">
            <div className="flex-1 min-w-0 space-y-5">
              <div className="flex items-center gap-2 p-3 bg-sky-50 border border-sky-100 rounded-xl text-xs text-sky-700">
                <Plane className="size-4 shrink-0" />
                <span>Air freight quote — charges are based on chargeable weight (actual vs volumetric, whichever is higher).</span>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Client & Shipment</span></div>
                <div className="px-5 py-5 grid grid-cols-2 gap-4">
                  <Field label="Client" required><input className={INPUT} placeholder="Company name" defaultValue="Gulf Fabrics" /></Field>
                  <Field label="Contact Person"><input className={INPUT} placeholder="Contact at client" defaultValue="Noor Al-Hassan" /></Field>
                  <Field label="Shipment Type" required>
                    <div className="flex gap-2">
                      {["Export", "Import"].map((t) => (
                        <label key={t} className="flex-1 flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 cursor-pointer hover:bg-neutral-50 has-[:checked]:border-neutral-900">
                          <input type="radio" name="type" value={t} className="accent-neutral-900" defaultChecked={t === "Import"} />
                          {t === "Export" ? <ArrowUpFromLine className="size-3.5 text-emerald-600" /> : <ArrowDownToLine className="size-3.5 text-blue-600" />}
                          <span className="text-xs font-medium">{t}</span>
                        </label>
                      ))}
                    </div>
                  </Field>
                  <Field label="Mode (Air)">
                    <div className="h-9 flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3">
                      <Plane className="size-4 text-sky-600" />
                      <span className="text-sm font-medium text-sky-800">Air Freight</span>
                    </div>
                  </Field>
                  <Field label="Airport of Departure (Origin)" required><input className={INPUT} placeholder="e.g. BOM – Mumbai CSIA" defaultValue="DXB – Dubai International" /></Field>
                  <Field label="Airport of Destination" required><input className={INPUT} placeholder="e.g. DXB – Dubai" defaultValue="BOM – Mumbai CSIA" /></Field>
                  <Field label="Airline / Carrier"><input className={INPUT} placeholder="e.g. Emirates SkyCargo" defaultValue="Emirates SkyCargo" /></Field>
                  <Field label="AWB Number"><input className={INPUT} placeholder="e.g. 176-12345678" /></Field>
                  <Field label="Commodity"><input className={INPUT} placeholder="e.g. Pharma, Electronics, Garments" defaultValue="Fashion Fabric Rolls" /></Field>
                  <Field label="Special Handling">
                    <select className={SELECT}><option value="">None</option><option>Temperature Controlled</option><option>Dangerous Goods (DGR)</option><option>Perishables</option><option>Live Animals</option><option>Valuables</option></select>
                  </Field>
                </div>
              </div>

              {/* Weight / dimensions */}
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Weight & Dimensions</span></div>
                <div className="px-5 py-5 grid grid-cols-3 gap-4">
                  <Field label="Actual Weight (kg)" required><input className={INPUT} placeholder="e.g. 620" defaultValue="620" /></Field>
                  <Field label="Volumetric Weight (kg)"><input className={INPUT} placeholder="Auto-calculated" defaultValue="480" /></Field>
                  <Field label="Chargeable Weight (kg)">
                    <div className="h-9 flex items-center rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-emerald-800">620 kg</div>
                  </Field>
                  <Field label="No. of Pieces"><input className={INPUT} placeholder="e.g. 12" defaultValue="12" /></Field>
                  <Field label="Incoterms"><select className={SELECT}><option>DAP</option><option>DDP</option><option>FOB</option><option>CIF</option><option>EXW</option></select></Field>
                  <Field label="Valid Until" required><input type="date" className={INPUT} /></Field>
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
                      <th className="text-right font-medium px-3 py-2.5 w-20">Qty/Wt</th>
                      <th className="text-left font-medium px-3 py-2.5 w-20">Curr.</th>
                      <th className="text-right font-medium px-3 py-2.5 w-24">Rate</th>
                      <th className="text-right font-medium px-5 py-2.5 w-28">Amount</th>
                      <th className="w-10 px-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {AIR_CHARGES.map((row, i) => (
                      <tr key={i} className="hover:bg-neutral-50/50">
                        <td className="px-5 py-2"><input className="w-full text-sm text-neutral-800 bg-transparent outline-none focus:bg-neutral-50 rounded px-1" defaultValue={row.description} /></td>
                        <td className="px-3 py-2"><input className="w-full text-xs text-neutral-500 bg-transparent outline-none" defaultValue={row.unit} /></td>
                        <td className="px-3 py-2 text-right"><input className="w-16 text-xs text-right text-neutral-700 bg-transparent outline-none" defaultValue={row.qty} /></td>
                        <td className="px-3 py-2"><select className="text-xs bg-transparent outline-none"><option>USD</option></select></td>
                        <td className="px-3 py-2 text-right"><input className="w-20 text-xs text-right text-neutral-700 bg-transparent outline-none" defaultValue={row.rate} /></td>
                        <td className="px-5 py-2 text-right text-sm font-medium text-neutral-900">USD {(row.qty * row.rate).toFixed(0)}</td>
                        <td className="px-3 py-2 text-center"><button className="text-neutral-300 hover:text-red-500"><Trash2 className="size-3.5" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="border-t border-neutral-200 px-5 py-3 flex justify-end gap-8">
                  <span className="text-xs text-neutral-500">Total</span>
                  <span className="text-sm font-bold text-neutral-900">USD {AIR_CHARGES.reduce((s, r) => s + r.qty * r.rate, 0).toFixed(0)}</span>
                </div>
              </div>
            </div>

            <div className="w-56 shrink-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-4">
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Air Quote Summary</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs"><span className="text-neutral-500">Chargeable Wt</span><span className="font-medium">620 kg</span></div>
                  <div className="flex justify-between text-xs"><span className="text-neutral-500">Rate / kg</span><span className="font-medium">USD 2.80</span></div>
                  <div className="flex justify-between text-xs"><span className="text-neutral-500">Surcharges</span><span className="font-medium">USD {(AIR_CHARGES.slice(1).reduce((s, r) => s + r.qty * r.rate, 0)).toFixed(0)}</span></div>
                  <div className="flex justify-between text-sm font-bold border-t border-neutral-100 pt-2 mt-2"><span>Total</span><span>USD {AIR_CHARGES.reduce((s, r) => s + r.qty * r.rate, 0).toFixed(0)}</span></div>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-4 space-y-2">
                <button className="w-full h-8 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800">Save & Send</button>
                <button className="w-full h-8 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50">Save as Draft</button>
                <button onClick={() => navigate("/quotes")} className="w-full h-8 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-500 hover:bg-neutral-50">Cancel</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
