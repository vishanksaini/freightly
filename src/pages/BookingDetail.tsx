import React from "react";
import { useLocation, useParams } from "wouter";
import {
  Search, Bell, ChevronRight, ArrowLeft, Ship, ArrowUpFromLine, CheckCircle2,
  Circle, AlertTriangle, FileText, Download, Upload, Eye, Pencil, Trash2,
  CheckCheck, XCircle, RefreshCw, Phone, Mail, Users, MessageSquare,
  ClipboardList, Plus, MoreHorizontal, Clock, MapPin, Send, Printer,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type MilestoneStatus = "done" | "active" | "pending" | "delayed";
const MILESTONES = [
  { label: "Booking Confirmed",        date: "14 Apr 2026", actual: "14 Apr 2026", status: "done" as MilestoneStatus,    location: "Mumbai, IN" },
  { label: "Cargo Pick-up",            date: "20 Apr 2026", actual: "20 Apr 2026", status: "done" as MilestoneStatus,    location: "ICD Patparganj" },
  { label: "Gate In – Origin Port",    date: "21 Apr 2026", actual: "21 Apr 2026", status: "done" as MilestoneStatus,    location: "INBOM – JNPT" },
  { label: "Vessel Departure (ETD)",   date: "22 Apr 2026", actual: "22 Apr 2026", status: "done" as MilestoneStatus,    location: "INBOM – JNPT" },
  { label: "Transshipment – Singapore",date: "29 Apr 2026", actual: "30 Apr 2026", status: "done" as MilestoneStatus,    location: "SGSIN – PSA" },
  { label: "Vessel Departure – Leg 2", date: "30 Apr 2026", actual: "01 May 2026", status: "delayed" as MilestoneStatus, location: "SGSIN – PSA", note: "1-day delay due to port congestion" },
  { label: "Vessel Arrival (ETA)",     date: "08 May 2026", status: "active" as MilestoneStatus,  location: "AEDXB – Jebel Ali" },
  { label: "Gate Out – Destination",   date: "10 May 2026", status: "pending" as MilestoneStatus, location: "AEDXB – Jebel Ali" },
  { label: "Cargo Delivered",          date: "12 May 2026", status: "pending" as MilestoneStatus, location: "Dubai, AE" },
];
const DOCUMENTS = [
  { name: "Bill of Lading – MSCU 7842310",      type: "B/L",           uploaded: "22 Apr 2026", size: "248 KB", status: "Approved" as const },
  { name: "Commercial Invoice #INV-2026-0892",  type: "Invoice",        uploaded: "20 Apr 2026", size: "182 KB", status: "Approved" as const },
  { name: "Packing List",                       type: "Packing List",   uploaded: "20 Apr 2026", size: "96 KB",  status: "Approved" as const },
  { name: "Certificate of Origin",              type: "CO",             uploaded: "19 Apr 2026", size: "310 KB", status: "Approved" as const },
  { name: "Insurance Certificate",              type: "Insurance",      uploaded: "18 Apr 2026", size: "154 KB", status: "Approved" as const },
  { name: "Arrival Notice",                     type: "Arrival Notice", uploaded: "–",           size: "–",      status: "Pending" as const  },
  { name: "Delivery Order",                     type: "D/O",            uploaded: "–",           size: "–",      status: "Pending" as const  },
];
const COST_ROWS = [
  { description: "Ocean Freight – INBOM → AEDXB", amount: "1,850.00", payMode: "Prepaid", status: "Invoiced" as const },
  { description: "Bunker Adjustment (BAF)",        amount: "185.00",   payMode: "Prepaid", status: "Invoiced" as const },
  { description: "Origin THC",                     amount: "210.00",   payMode: "Prepaid", status: "Paid" as const },
  { description: "Origin Documentation",           amount: "85.00",    payMode: "Prepaid", status: "Paid" as const },
  { description: "Port Congestion Surcharge",      amount: "75.00",    payMode: "Prepaid", status: "Pending" as const },
  { description: "Destination THC",               amount: "195.00",   payMode: "Collect", status: "Pending" as const },
];

const TABS = ["Overview", "Documents", "Milestones", "Cost Sheet", "Follow-ups"];

function MilestoneIcon({ status }: { status: MilestoneStatus }) {
  if (status === "done") return <CheckCircle2 className="size-5 text-emerald-500 shrink-0" />;
  if (status === "active") return <div className="size-5 rounded-full border-2 border-blue-500 bg-blue-50 shrink-0 flex items-center justify-center"><div className="size-2 rounded-full bg-blue-500" /></div>;
  if (status === "delayed") return <AlertTriangle className="size-5 text-amber-500 shrink-0" />;
  return <Circle className="size-5 text-slate-300 shrink-0" />;
}

function DocStatus({ status }: { status: "Approved" | "Pending" | "Rejected" | "Draft" }) {
  const cls = status === "Approved" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
    : status === "Pending" ? "bg-amber-50 text-amber-700 ring-1 ring-amber-100"
    : "bg-red-50 text-red-700 ring-1 ring-red-100";
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${cls}`}>{status}</span>;
}

function CostStatus({ status }: { status: "Paid" | "Invoiced" | "Pending" }) {
  const cls = status === "Paid" ? "bg-emerald-50 text-emerald-700" : status === "Invoiced" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-500";
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${cls}`}>{status}</span>;
}

export default function BookingDetail() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = React.useState("Overview");

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search bookings, clients…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <button onClick={() => navigate("/bookings")} className="hover:text-neutral-600">Bookings</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">BK-2041</span>
          </div>

          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/bookings")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-xl font-semibold text-neutral-900">BK-2041</h1>
                  <span className="font-mono text-xs text-neutral-500">MSCU 7842310</span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 ring-1 ring-blue-100"><Ship className="size-3" /> In Transit</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">ABC Exports Pvt. Ltd. · Export · JNPT → DXB via Singapore · Maersk</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Pencil className="size-3.5" /> Edit</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Printer className="size-3.5" /> Print</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800"><Send className="size-3.5" /> Update Client</button>
              <button className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-4 text-neutral-500" /></button>
            </div>
          </div>

          {/* Tabs */}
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
                  {[["Client", "ABC Exports Pvt. Ltd."], ["Contact", "Rajesh Kumar"], ["B/L Number", "MSCU 7842310"], ["Mode", "Sea (FCL – 1×40'HC)"], ["Carrier", "Maersk"], ["Vessel", "MSC MAYA – Voyage 024W"], ["POL", "INBOM – JNPT, Mumbai"], ["POD", "AEDXB – Jebel Ali, Dubai"], ["ETD", "22 Apr 2026"], ["ETA", "08 May 2026 (delayed)"], ["Commodity", "Textiles / Garments"], ["Gross Weight", "18,400 kg"]].map(([label, value]) => (
                    <div key={label} className="border-b border-neutral-50 pb-3">
                      <p className="text-[11px] text-neutral-400 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-neutral-900">{value}</p>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === "Milestones" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Shipment Milestones</span></div>
                  <div className="px-5 py-4">
                    <div className="space-y-4">
                      {MILESTONES.map((m, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex flex-col items-center gap-1">
                            <MilestoneIcon status={m.status} />
                            {i < MILESTONES.length - 1 && <div className={`w-0.5 h-6 ${m.status === "done" ? "bg-emerald-400" : "bg-neutral-200"}`} />}
                          </div>
                          <div className={`flex-1 rounded-lg border px-4 py-3 ${m.status === "active" ? "border-blue-200 bg-blue-50/50" : m.status === "delayed" ? "border-amber-200 bg-amber-50/50" : "border-neutral-100 bg-white"}`}>
                            <div className="flex items-center justify-between">
                              <span className={`text-sm font-medium ${m.status === "active" ? "text-blue-800" : m.status === "delayed" ? "text-amber-800" : m.status === "pending" ? "text-neutral-400" : "text-neutral-900"}`}>{m.label}</span>
                              <div className="flex items-center gap-2 text-xs text-neutral-400">
                                <MapPin className="size-3" />
                                <span>{m.location}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-[11px] text-neutral-400">
                              <span>Planned: {m.date}</span>
                              {m.actual && <span className={m.status === "delayed" ? "text-amber-600 font-medium" : "text-emerald-600"}>Actual: {m.actual}</span>}
                            </div>
                            {m.note && <p className="text-[11px] text-amber-700 mt-1">{m.note}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "Documents" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-900">Documents</span>
                    <button className="inline-flex items-center gap-1 h-7 px-3 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800"><Upload className="size-3.5" /> Upload</button>
                  </div>
                  <table className="w-full text-sm">
                    <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                      <tr>
                        <th className="text-left font-medium px-5 py-2.5">Document</th>
                        <th className="text-left font-medium px-3 py-2.5">Type</th>
                        <th className="text-left font-medium px-3 py-2.5">Uploaded</th>
                        <th className="text-left font-medium px-3 py-2.5">Size</th>
                        <th className="text-left font-medium px-3 py-2.5">Status</th>
                        <th className="px-5 py-2.5 w-10" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {DOCUMENTS.map((doc) => (
                        <tr key={doc.name} className="hover:bg-neutral-50/70">
                          <td className="px-5 py-3 flex items-center gap-2"><FileText className="size-4 text-neutral-400 shrink-0" /><span className="text-xs font-medium text-neutral-800">{doc.name}</span></td>
                          <td className="px-3 py-3"><span className="text-xs text-neutral-500">{doc.type}</span></td>
                          <td className="px-3 py-3"><span className="text-xs text-neutral-600">{doc.uploaded}</span></td>
                          <td className="px-3 py-3"><span className="text-xs text-neutral-500">{doc.size}</span></td>
                          <td className="px-3 py-3"><DocStatus status={doc.status} /></td>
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
                  <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Cost Sheet</span></div>
                  <table className="w-full text-sm">
                    <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                      <tr>
                        <th className="text-left font-medium px-5 py-2.5">Description</th>
                        <th className="text-right font-medium px-3 py-2.5">Amount (USD)</th>
                        <th className="text-left font-medium px-3 py-2.5">Pay Mode</th>
                        <th className="text-left font-medium px-3 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {COST_ROWS.map((r, i) => (
                        <tr key={i} className="hover:bg-neutral-50/70">
                          <td className="px-5 py-3 text-xs text-neutral-800">{r.description}</td>
                          <td className="px-3 py-3 text-xs text-right font-semibold text-neutral-900">{r.amount}</td>
                          <td className="px-3 py-3 text-xs text-neutral-500">{r.payMode}</td>
                          <td className="px-3 py-3"><CostStatus status={r.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="border-t border-neutral-200 px-5 py-3 flex justify-end gap-8">
                    <span className="text-xs text-neutral-500">Total</span>
                    <span className="text-sm font-bold text-neutral-900">USD 2,600.00</span>
                  </div>
                </div>
              )}
              {activeTab === "Follow-ups" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5">
                  <button onClick={() => navigate("/follow-ups/set-meeting")} className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800 mb-4"><Plus className="size-3.5" /> Add Follow-Up</button>
                  <div className="space-y-2">
                    {[{ label: "Call client re: ETA update", type: "Call", due: "Today 3:00 PM", done: false, overdue: true },
                      { label: "Send arrival notice once released", type: "Email", due: "7 May 2026", done: false, overdue: false },
                      { label: "Confirm delivery appointment", type: "Meeting", due: "8 May 2026", done: false, overdue: false },
                      { label: "Issue Commercial Invoice to client", type: "Email", due: "20 Apr 2026", done: true, overdue: false }].map((f, i) => (
                      <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${f.done ? "border-emerald-100 bg-emerald-50/30" : f.overdue ? "border-red-200 bg-red-50/30" : "border-neutral-200"}`}>
                        {f.done ? <CheckCircle2 className="size-4 text-emerald-500 shrink-0" /> : <Clock className={`size-4 shrink-0 ${f.overdue ? "text-red-500" : "text-neutral-400"}`} />}
                        <div className="flex-1"><p className={`text-xs font-medium ${f.done ? "line-through text-neutral-400" : "text-neutral-900"}`}>{f.label}</p>
                          <p className={`text-[11px] mt-0.5 ${f.overdue ? "text-red-600 font-semibold" : "text-neutral-400"}`}>{f.type} · {f.due}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="w-60 shrink-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Key Dates</div>
                <div className="px-4 py-3 space-y-2.5">
                  {[["Booking Date", "14 Apr 2026"], ["Cargo Pickup", "20 Apr 2026"], ["ETD", "22 Apr 2026"], ["ETA (Revised)", "09 May 2026 ⚠️"]].map(([l, v]) => (
                    <div key={l} className="flex justify-between text-xs">
                      <span className="text-neutral-400">{l}</span>
                      <span className="font-medium text-neutral-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">In-Charge</div>
                <div className="px-4 py-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-semibold text-amber-800">JM</div>
                  <div><div className="text-xs font-medium">John Mehta</div><div className="text-[11px] text-neutral-500">Sales · Mumbai</div></div>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Cost Summary</div>
                <div className="px-4 py-3 space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-neutral-400">Paid</span><span className="text-emerald-700 font-semibold">USD 295.00</span></div>
                  <div className="flex justify-between"><span className="text-neutral-400">Invoiced</span><span className="text-blue-700 font-semibold">USD 2,035.00</span></div>
                  <div className="flex justify-between"><span className="text-neutral-400">Pending</span><span className="text-amber-700 font-semibold">USD 270.00</span></div>
                  <div className="flex justify-between border-t border-neutral-100 pt-1.5 font-bold text-neutral-900"><span>Total</span><span>USD 2,600.00</span></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
