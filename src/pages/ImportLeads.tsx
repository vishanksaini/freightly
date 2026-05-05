import { useLocation } from "wouter";
import { Search, Bell, ChevronRight, ArrowLeft, Upload, FileText, CheckCircle2, AlertTriangle, Download, X } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const PREVIEW_ROWS = [
  { company: "Zenith Impex",    contact: "Rakesh Jain",    phone: "+91 99876 00001", email: "rakesh@zenith.in",     pol: "JNPT", pod: "DXB", status: "ok" },
  { company: "Pacific Lines",   contact: "Chen Wei",       phone: "+86 131 0000 1111", email: "chen@pacific.com",  pol: "BOM",  pod: "SIN", status: "ok" },
  { company: "Alpine Trading",  contact: "Klaus Bauer",    phone: "+49 30 12345678", email: "duplicate",            pol: "DEL",  pod: "FRA", status: "warn" },
  { company: "Urban Cargo",     contact: "",               phone: "+91 88000 00003", email: "cargo@urban.com",      pol: "MAA",  pod: "NYC", status: "error" },
  { company: "GlobalX Freight", contact: "Priya Menon",   phone: "+91 77000 00004", email: "priya@globalx.in",     pol: "BLR",  pod: "LHR", status: "ok" },
];

export default function ImportLeads() {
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
            <span className="text-neutral-700 font-medium">Import Leads</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/leads")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <h1 className="text-xl font-semibold text-neutral-900">Import Leads from CSV</h1>
            </div>
          </div>

          <div className="max-w-3xl space-y-5">
            {/* Step 1: Upload */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white">1</span>
                <span className="text-sm font-semibold text-neutral-900">Upload your CSV file</span>
              </div>
              <div className="px-5 py-8 flex flex-col items-center">
                <div className="w-full max-w-md border-2 border-dashed border-neutral-300 rounded-xl flex flex-col items-center py-10 gap-3 hover:border-neutral-400 transition cursor-pointer bg-neutral-50">
                  <Upload className="size-8 text-neutral-400" />
                  <div className="text-center">
                    <p className="text-sm font-medium text-neutral-700">Drop your CSV file here</p>
                    <p className="text-xs text-neutral-400 mt-1">or <span className="text-neutral-900 underline cursor-pointer">click to browse</span></p>
                  </div>
                  <p className="text-[10px] text-neutral-400">Max 10 MB · CSV only</p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Download className="size-3.5" /> Download Template</button>
                  <span className="text-xs text-neutral-400">Use our template for best results</span>
                </div>
              </div>
            </div>

            {/* Step 2: Map fields */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white">2</span>
                <span className="text-sm font-semibold text-neutral-900">Map Columns</span>
              </div>
              <div className="px-5 py-4 space-y-2">
                {[["Company Name", "Company"], ["Contact Person", "Contact"], ["Phone", "Phone Number"], ["Email", "Email Address"], ["POL", "Port of Loading"], ["POD", "Port of Discharge"]].map(([csv, crm]) => (
                  <div key={csv} className="flex items-center gap-3">
                    <div className="flex-1 h-8 rounded-lg border border-neutral-200 bg-neutral-50 px-3 flex items-center text-xs text-neutral-500">{csv}</div>
                    <span className="text-xs text-neutral-400">→</span>
                    <select className="flex-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-700 appearance-none focus:outline-none">
                      <option>{crm}</option><option>Custom field</option><option>Skip</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Preview */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white">3</span>
                  <span className="text-sm font-semibold text-neutral-900">Preview (sample CSV loaded)</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1 text-emerald-600"><CheckCircle2 className="size-3.5" /> 4 valid</span>
                  <span className="flex items-center gap-1 text-amber-600"><AlertTriangle className="size-3.5" /> 1 duplicate</span>
                  <span className="flex items-center gap-1 text-red-600"><X className="size-3.5" /> 1 error</span>
                </div>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                  <tr>
                    <th className="text-left font-medium px-4 py-2.5 w-8" />
                    <th className="text-left font-medium px-3 py-2.5">Company</th>
                    <th className="text-left font-medium px-3 py-2.5">Contact</th>
                    <th className="text-left font-medium px-3 py-2.5">Phone</th>
                    <th className="text-left font-medium px-3 py-2.5">Email</th>
                    <th className="text-left font-medium px-3 py-2.5">POL</th>
                    <th className="text-left font-medium px-3 py-2.5">POD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {PREVIEW_ROWS.map((row, i) => (
                    <tr key={i} className={row.status === "error" ? "bg-red-50/30" : row.status === "warn" ? "bg-amber-50/30" : ""}>
                      <td className="px-4 py-2.5">
                        {row.status === "ok" ? <CheckCircle2 className="size-4 text-emerald-500" /> : row.status === "warn" ? <AlertTriangle className="size-4 text-amber-500" /> : <X className="size-4 text-red-500" />}
                      </td>
                      <td className="px-3 py-2.5 text-xs font-medium text-neutral-900">{row.company}</td>
                      <td className="px-3 py-2.5 text-xs text-neutral-600">{row.contact || <span className="text-red-500 italic">missing</span>}</td>
                      <td className="px-3 py-2.5 text-xs text-neutral-600">{row.phone}</td>
                      <td className="px-3 py-2.5 text-xs text-neutral-600">{row.email === "duplicate" ? <span className="text-amber-600 flex items-center gap-1"><AlertTriangle className="size-3" /> Duplicate email</span> : row.email}</td>
                      <td className="px-3 py-2.5 text-xs font-mono font-semibold text-neutral-700">{row.pol}</td>
                      <td className="px-3 py-2.5 text-xs font-mono font-semibold text-neutral-700">{row.pod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-2 pb-8">
              <button onClick={() => navigate("/leads")} className="h-9 px-5 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button onClick={() => navigate("/leads")} className="h-9 px-5 rounded-lg bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800 flex items-center gap-2"><FileText className="size-4" /> Import 4 Valid Leads</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
