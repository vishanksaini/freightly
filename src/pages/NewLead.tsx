import { useLocation } from "wouter";
import { Search, Bell, ChevronRight, ArrowLeft, Ship, Plane, ArrowUpFromLine, ArrowDownToLine, Plus, X } from "lucide-react";
import Sidebar from "@/components/Sidebar";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-neutral-700">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>
      {children}
    </div>
  );
}
const INPUT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 focus:border-neutral-400 transition w-full";
const SELECT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 w-full appearance-none";

export default function NewLead() {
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
            <button onClick={() => navigate("/leads")} className="hover:text-neutral-600">Leads</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">New Lead</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/leads")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <h1 className="text-xl font-semibold text-neutral-900">Create New Lead</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => navigate("/leads")} className="h-8 px-4 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button className="h-8 px-4 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800">Save Lead</button>
            </div>
          </div>

          <div className="max-w-3xl space-y-5">
            {/* Company & Contact */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Company & Contact</span></div>
              <div className="px-5 py-5 grid grid-cols-2 gap-4">
                <Field label="Company Name" required><input className={INPUT} placeholder="e.g. ABC Exports Pvt. Ltd." /></Field>
                <Field label="Contact Person" required><input className={INPUT} placeholder="e.g. Rajesh Kumar" /></Field>
                <Field label="Phone Number"><input className={INPUT} placeholder="+91 98200 00000" /></Field>
                <Field label="Email Address"><input className={INPUT} placeholder="rajesh@abcexports.com" /></Field>
                <Field label="City"><input className={INPUT} placeholder="e.g. Mumbai" /></Field>
                <Field label="Lead Source">
                  <select className={SELECT}><option value="">Select source</option><option>Referral</option><option>Website</option><option>Cold Call</option><option>Trade Show</option><option>LinkedIn</option><option>Walk-in</option></select>
                </Field>
              </div>
            </div>

            {/* Shipment */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Shipment Details</span></div>
              <div className="px-5 py-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Shipment Type" required>
                    <div className="flex gap-2">
                      {["Export", "Import"].map((t) => (
                        <label key={t} className="flex-1 flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 cursor-pointer hover:bg-neutral-50 has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-50">
                          <input type="radio" name="type" value={t} className="accent-neutral-900" defaultChecked={t === "Export"} />
                          {t === "Export" ? <ArrowUpFromLine className="size-3.5 text-emerald-600" /> : <ArrowDownToLine className="size-3.5 text-blue-600" />}
                          <span className="text-xs font-medium">{t}</span>
                        </label>
                      ))}
                    </div>
                  </Field>
                  <Field label="Mode" required>
                    <div className="flex gap-2">
                      {["Sea", "Air"].map((m) => (
                        <label key={m} className="flex-1 flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 cursor-pointer hover:bg-neutral-50 has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-50">
                          <input type="radio" name="mode" value={m} className="accent-neutral-900" defaultChecked={m === "Sea"} />
                          {m === "Sea" ? <Ship className="size-3.5 text-blue-600" /> : <Plane className="size-3.5 text-sky-600" />}
                          <span className="text-xs font-medium">{m}</span>
                        </label>
                      ))}
                    </div>
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Port of Loading (POL)" required><input className={INPUT} placeholder="e.g. JNPT, Mumbai" /></Field>
                  <Field label="Port of Discharge (POD)" required><input className={INPUT} placeholder="e.g. DXB, Dubai" /></Field>
                  <Field label="Commodity"><input className={INPUT} placeholder="e.g. Textiles, Machinery…" /></Field>
                  <Field label="Incoterms"><select className={SELECT}><option value="">Select Incoterms</option><option>FOB</option><option>CIF</option><option>CFR</option><option>EXW</option><option>DDP</option></select></Field>
                  <Field label="Est. Weight"><input className={INPUT} placeholder="e.g. 12,400 kg" /></Field>
                  <Field label="Container Type"><select className={SELECT}><option value="">Select container</option><option>20' GP</option><option>40' GP</option><option>40' HC</option><option>Reefer</option><option>Bulk</option></select></Field>
                </div>
              </div>
            </div>

            {/* Assignment */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Assignment</span></div>
              <div className="px-5 py-5 grid grid-cols-2 gap-4">
                <Field label="In-Charge">
                  <select className={SELECT}><option>John Mehta</option><option>Priya Rao</option><option>Anita Singh</option></select>
                </Field>
                <Field label="Lead Quality">
                  <select className={SELECT}><option value="">Select quality</option><option>Hot</option><option>Warm</option><option>Cold</option><option>Potential</option></select>
                </Field>
                <div className="col-span-2">
                  <Field label="Notes">
                    <textarea className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 resize-none h-20" placeholder="Any additional context about this lead…" />
                  </Field>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 pb-8">
              <button onClick={() => navigate("/leads")} className="h-9 px-5 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button className="h-9 px-5 rounded-lg bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800">Save Lead</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
