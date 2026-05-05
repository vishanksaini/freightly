import React from "react";
import { useLocation, useParams } from "wouter";
import {
  Search, Bell, ChevronRight, ArrowLeft, Ship, ArrowUpFromLine,
  CheckCircle2, Circle, AlertTriangle, FileText, Download, Upload,
  Eye, Pencil, Trash2, Phone, Mail, ClipboardList, Plus, MoreHorizontal,
  Clock, MapPin, Send, Printer, Package2, ExternalLink,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

const TABS = ["Overview", "Documents", "Milestones", "Cost Sheet"];

const MILESTONES = [
  { label: "Job Created",              date: "10 Apr 2026", status: "done" as const,    location: "Mumbai, IN" },
  { label: "Booking Confirmed",        date: "14 Apr 2026", status: "done" as const,    location: "Mumbai, IN" },
  { label: "Cargo Pick-up",            date: "20 Apr 2026", status: "done" as const,    location: "ICD Patparganj" },
  { label: "Gate In – Origin Port",    date: "21 Apr 2026", status: "done" as const,    location: "INBOM – JNPT" },
  { label: "Vessel Departure (ETD)",   date: "22 Apr 2026", status: "done" as const,    location: "INBOM – JNPT" },
  { label: "Transshipment",            date: "29 Apr 2026", status: "done" as const,    location: "SGSIN – PSA" },
  { label: "Vessel Arrival (ETA)",     date: "08 May 2026", status: "active" as const,  location: "AEDXB – Jebel Ali" },
  { label: "Cargo Delivered",          date: "12 May 2026", status: "pending" as const, location: "Dubai, AE" },
  { label: "Job Closed",               date: "—",           status: "pending" as const, location: "—" },
];

const DOCS = [
  { name: "Bill of Lading",           type: "B/L",         date: "22 Apr 2026", status: "Approved" as const },
  { name: "Commercial Invoice",       type: "Invoice",      date: "20 Apr 2026", status: "Approved" as const },
  { name: "Packing List",             type: "Packing",      date: "20 Apr 2026", status: "Approved" as const },
  { name: "Certificate of Origin",    type: "CO",           date: "19 Apr 2026", status: "Approved" as const },
  { name: "Arrival Notice",           type: "Arrival",      date: "–",           status: "Pending" as const },
  { name: "Proof of Delivery",        type: "POD",          date: "–",           status: "Pending" as const },
];

const COSTS = [
  { description: "Ocean Freight",       amount: "1,850.00", status: "Invoiced" as const },
  { description: "Bunker Adjustment",   amount: "185.00",   status: "Invoiced" as const },
  { description: "Origin THC",          amount: "210.00",   status: "Paid" as const },
  { description: "Destination THC",     amount: "195.00",   status: "Pending" as const },
  { description: "Custom Clearance",    amount: "350.00",   status: "Pending" as const },
];

function MilestoneIcon({ status }: { status: "done" | "active" | "pending" | "delayed" }) {
  if (status === "done") return <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />;
  if (status === "active") return <div className="size-4 rounded-full border-2 border-blue-500 bg-blue-50 shrink-0" />;
  if (status === "delayed") return <AlertTriangle className="size-4 text-amber-500 shrink-0" />;
  return <Circle className="size-4 text-slate-300 shrink-0" />;
}

function DocStatusBadge({ status }: { status: "Approved" | "Pending" }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${status === "Approved" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" : "bg-amber-50 text-amber-700 ring-1 ring-amber-100"}`}>{status}</span>;
}

function CostStatusBadge({ status }: { status: "Paid" | "Invoiced" | "Pending" }) {
  const cls = status === "Paid" ? "bg-emerald-50 text-emerald-700" : status === "Invoiced" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-500";
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${cls}`}>{status}</span>;
}

export default function JobDetail() {
  const [, navigate] = useLocation();
  const params = useParams() as { id: string };
  const [activeTab, setActiveTab] = React.useState("Overview");

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search jobs…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <button onClick={() => navigate("/jobs")} className="hover:text-neutral-600">Jobs</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">{params.id || "JOB-2041"}</span>
          </div>

          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/jobs")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-xl font-semibold">{params.id || "JOB-2041"}</h1>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 ring-1 ring-blue-100"><Ship className="size-3" /> In Transit</span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><ArrowUpFromLine className="size-2.5" /> Export</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">Aurora Trading · JNPT → Long Beach · Maersk / BK-2041</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Pencil className="size-3.5" /> Edit</button>
              <button onClick={() => navigate("/bookings/BK-2041")} className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Package2 className="size-3.5" /> View Booking</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800"><Send className="size-3.5" /> Update</button>
              <button className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-4 text-neutral-500" /></button>
            </div>
          </div>

          <div className="flex gap-1 border-b border-neutral-200 mb-5">
            {TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-xs font-semibold border-b-2 -mb-px transition ${activeTab === tab ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {tab}
              </button>
            ))}
          </div>

          <div className="flex gap-5">
            <div className="flex-1 min-w-0 space-y-4">
              {activeTab === "Overview" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5 grid grid-cols-2 gap-4">
                  {[["Job ID", params.id || "JOB-2041"], ["Client", "Aurora Trading"], ["Shipment Type", "Export"], ["Mode", "Sea (FCL – 1×40'HC)"], ["POL", "JNPT, Mumbai"], ["POD", "Long Beach, USA"], ["Carrier", "Maersk"], ["Booking Ref", "BK-2041"], ["B/L No.", "MSCU 7842310"], ["ETD", "12 May 2026"], ["ETA", "28 May 2026"], ["Status", "In Transit"]].map(([label, value]) => (
                    <div key={label} className="border-b border-neutral-50 pb-3">
                      <p className="text-[11px] text-neutral-400 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-neutral-900">{value}</p>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === "Milestones" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold">Job Milestones</span></div>
                  <div className="px-5 py-4 space-y-3">
                    {MILESTONES.map((m, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="flex flex-col items-center gap-1">
                          <MilestoneIcon status={m.status} />
                          {i < MILESTONES.length - 1 && <div className={`w-0.5 h-5 ${m.status === "done" ? "bg-emerald-400" : "bg-neutral-200"}`} />}
                        </div>
                        <div className={`flex-1 rounded-lg border px-4 py-2.5 ${m.status === "active" ? "border-blue-200 bg-blue-50/50" : m.status === "pending" ? "border-neutral-100" : "border-neutral-100"}`}>
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-medium ${m.status === "active" ? "text-blue-800" : m.status === "pending" ? "text-neutral-400" : "text-neutral-900"}`}>{m.label}</span>
                            <div className="flex items-center gap-1.5 text-[11px] text-neutral-400"><MapPin className="size-3" />{m.location}</div>
                          </div>
                          {m.date !== "—" && <p className={`text-[11px] mt-0.5 ${m.status === "done" ? "text-emerald-600" : "text-neutral-400"}`}>Planned: {m.date}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === "Documents" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                    <span className="text-sm font-semibold">Documents</span>
                    <button className="inline-flex items-center gap-1 h-7 px-3 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800"><Upload className="size-3.5" /> Upload</button>
                  </div>
                  <table className="w-full text-sm">
                    <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                      <tr>
                        <th className="text-left font-medium px-5 py-2.5">Document</th>
                        <th className="text-left font-medium px-3 py-2.5">Type</th>
                        <th className="text-left font-medium px-3 py-2.5">Date</th>
                        <th className="text-left font-medium px-3 py-2.5">Status</th>
                        <th className="px-5 py-2.5 w-10" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {DOCS.map((doc) => (
                        <tr key={doc.name} className="hover:bg-neutral-50/70">
                          <td className="px-5 py-3 flex items-center gap-2"><FileText className="size-4 text-neutral-400 shrink-0" /><span className="text-xs font-medium text-neutral-800">{doc.name}</span></td>
                          <td className="px-3 py-3 text-xs text-neutral-500">{doc.type}</td>
                          <td className="px-3 py-3 text-xs text-neutral-600">{doc.date}</td>
                          <td className="px-3 py-3"><DocStatusBadge status={doc.status} /></td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-1">
                              {doc.status === "Approved" && <button className="flex size-6 items-center justify-center rounded border border-neutral-200 hover:bg-neutral-50"><Download className="size-3 text-neutral-500" /></button>}
                              <button className="flex size-6 items-center justify-center rounded border border-neutral-200 hover:bg-neutral-50"><Eye className="size-3 text-neutral-500" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {activeTab === "Cost Sheet" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold">Cost Sheet</span></div>
                  <table className="w-full text-sm">
                    <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                      <tr>
                        <th className="text-left font-medium px-5 py-2.5">Description</th>
                        <th className="text-right font-medium px-3 py-2.5">Amount (USD)</th>
                        <th className="text-left font-medium px-3 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {COSTS.map((r, i) => (
                        <tr key={i} className="hover:bg-neutral-50/70">
                          <td className="px-5 py-3 text-xs text-neutral-800">{r.description}</td>
                          <td className="px-3 py-3 text-xs text-right font-semibold text-neutral-900">{r.amount}</td>
                          <td className="px-3 py-3"><CostStatusBadge status={r.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="border-t border-neutral-200 px-5 py-3 flex justify-end gap-8">
                    <span className="text-xs text-neutral-500">Total</span>
                    <span className="text-sm font-bold text-neutral-900">USD 2,790.00</span>
                  </div>
                </div>
              )}
            </div>

            <div className="w-56 shrink-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Quick Links</div>
                <div className="px-3 py-3 space-y-1.5">
                  <button onClick={() => navigate("/bookings/BK-2041")} className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-50 text-xs text-neutral-700 transition"><Package2 className="size-3.5 text-neutral-400" /> Booking BK-2041 <ExternalLink className="size-3 text-neutral-300 ml-auto" /></button>
                  <button onClick={() => navigate("/quotes/1")} className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-neutral-50 text-xs text-neutral-700 transition"><FileText className="size-3.5 text-neutral-400" /> Quote Q-2041 <ExternalLink className="size-3 text-neutral-300 ml-auto" /></button>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Owner</div>
                <div className="px-4 py-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-xs font-semibold text-violet-800">PR</div>
                  <div><div className="text-xs font-medium">Priya N.</div><div className="text-[11px] text-neutral-500">Operations</div></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
