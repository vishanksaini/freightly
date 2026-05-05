import React from "react";
import { useLocation } from "wouter";
import {
  Search, Bell, Plus, Filter, ChevronLeft, ChevronRight, MoreHorizontal,
  ExternalLink, Download, Send, CheckCircle2, Clock, AlertTriangle,
  FileText, DollarSign, TrendingUp, ArrowDownToLine,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type InvStatus = "Draft" | "Sent" | "Paid" | "Overdue" | "Partial";
type Invoice = {
  id: string; ref: string; client: string; initials: string;
  jobRef: string; amount: string; dueDate: string; status: InvStatus;
  owner: string; ownerInitials: string; overdue?: boolean;
};

const INVOICES: Invoice[] = [
  { id: "1",  ref: "INV-2026-0902", client: "ABC Exports",       initials: "AE", jobRef: "JOB-2041", amount: "USD 2,600", dueDate: "15 May 2026", status: "Sent",    owner: "John Mehta",  ownerInitials: "JM" },
  { id: "2",  ref: "INV-2026-0901", client: "Vertex Pharma",     initials: "VP", jobRef: "JOB-2042", amount: "USD 4,800", dueDate: "10 May 2026", status: "Paid",    owner: "Anita Singh", ownerInitials: "AS" },
  { id: "3",  ref: "INV-2026-0898", client: "Pacific Movers",    initials: "PM", jobRef: "JOB-2043", amount: "USD 3,250", dueDate: "2 May 2026",  status: "Overdue", owner: "John Mehta",  ownerInitials: "JM", overdue: true },
  { id: "4",  ref: "INV-2026-0896", client: "Continental Steel", initials: "CS", jobRef: "JOB-2044", amount: "USD 7,100", dueDate: "20 May 2026", status: "Draft",   owner: "John Mehta",  ownerInitials: "JM" },
  { id: "5",  ref: "INV-2026-0894", client: "Sunrise Apparel",   initials: "SA", jobRef: "JOB-2045", amount: "USD 1,980", dueDate: "18 May 2026", status: "Partial", owner: "Priya Rao",   ownerInitials: "PR" },
  { id: "6",  ref: "INV-2026-0890", client: "Nordic Freight",    initials: "NF", jobRef: "JOB-2046", amount: "USD 5,420", dueDate: "25 May 2026", status: "Sent",    owner: "Priya Rao",   ownerInitials: "PR" },
  { id: "7",  ref: "INV-2026-0885", client: "Greenhill Foods",   initials: "GF", jobRef: "JOB-2047", amount: "USD 2,850", dueDate: "28 May 2026", status: "Draft",   owner: "Priya Rao",   ownerInitials: "PR" },
];

const STATUS_CONFIG: Record<InvStatus, { cls: string; icon: React.ReactNode }> = {
  Draft:   { cls: "bg-neutral-100 text-neutral-600",                             icon: <FileText className="size-3" /> },
  Sent:    { cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",               icon: <Send className="size-3" /> },
  Paid:    { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",      icon: <CheckCircle2 className="size-3" /> },
  Overdue: { cls: "bg-red-50 text-red-700 ring-1 ring-red-100",                  icon: <AlertTriangle className="size-3" /> },
  Partial: { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",            icon: <Clock className="size-3" /> },
};

const KPI = [
  { label: "Outstanding",   value: "$24.6K", icon: DollarSign,   color: "bg-amber-50 text-amber-600" },
  { label: "Overdue",       value: "$3.2K",  icon: AlertTriangle,color: "bg-red-50 text-red-600"     },
  { label: "Paid (May)",    value: "$48.1K", icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
  { label: "Invoiced Total",value: "$94.2K", icon: TrendingUp,   color: "bg-blue-50 text-blue-600"   },
];

const STATUS_TABS = [
  { label: "All", count: 28, active: true }, { label: "Draft", count: 7 }, { label: "Sent", count: 11 },
  { label: "Paid", count: 6 }, { label: "Overdue", count: 3 }, { label: "Partial", count: 1 },
];

export default function InvoicesPayments() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search invoices…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> New Invoice</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold">Invoices & Payments</h1>
            <p className="text-sm text-neutral-500 mt-0.5">28 invoices · <span className="text-red-600 font-medium">3 overdue</span> · $24.6K outstanding</p>
          </div>

          {/* KPI strip */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {KPI.map((k) => (
              <div key={k.label} className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="size-4" /></div>
                <div><div className="text-lg font-bold text-neutral-900">{k.value}</div><div className="text-xs text-neutral-500">{k.label}</div></div>
              </div>
            ))}
          </div>

          <div className="flex gap-1 border-b border-neutral-200 mb-4">
            {STATUS_TABS.map((tab) => (
              <button key={tab.label} className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition ${tab.active ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {tab.label}<span className={`ml-1.5 ${tab.active ? "text-neutral-900" : "text-neutral-400"}`}>{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Filter className="size-3.5" /> Filters</button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Date: This month <span className="ml-1 text-neutral-400">▾</span></button>
            <div className="ml-auto"><button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50"><Download className="size-3.5" /> Export</button></div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="w-10 px-4 py-2.5"><input type="checkbox" className="rounded border-neutral-300" /></th>
                  <th className="text-left font-medium px-2 py-2.5">Invoice #</th>
                  <th className="text-left font-medium px-2 py-2.5">Client</th>
                  <th className="text-left font-medium px-2 py-2.5">Job Ref</th>
                  <th className="text-right font-medium px-2 py-2.5">Amount</th>
                  <th className="text-left font-medium px-2 py-2.5">Due Date</th>
                  <th className="text-left font-medium px-2 py-2.5">Status</th>
                  <th className="text-left font-medium px-2 py-2.5">Owner</th>
                  <th className="px-4 py-2.5 w-20" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {INVOICES.map((inv) => {
                  const sc = STATUS_CONFIG[inv.status];
                  return (
                    <tr key={inv.id} className="hover:bg-neutral-50/70 group">
                      <td className="px-4 py-3"><input type="checkbox" className="rounded border-neutral-300" /></td>
                      <td className="px-2 py-3"><span className="font-mono text-xs font-semibold text-neutral-800">{inv.ref}</span></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{inv.initials}</div>
                          <span className="text-xs font-medium text-neutral-900">{inv.client}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <button onClick={() => navigate(`/jobs/${inv.jobRef}`)} className="font-mono text-xs font-semibold text-blue-600 hover:underline">{inv.jobRef}</button>
                      </td>
                      <td className="px-2 py-3 text-right"><span className="text-sm font-bold text-neutral-900">{inv.amount}</span></td>
                      <td className="px-2 py-3">
                        <span className={`text-xs font-medium ${inv.overdue ? "text-red-600 font-semibold" : "text-neutral-700"}`}>
                          {inv.overdue && <AlertTriangle className="size-3 inline mr-1" />}{inv.dueDate}
                        </span>
                      </td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${sc.cls}`}>{sc.icon} {inv.status}</span></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="flex size-6 items-center justify-center rounded-full bg-amber-100 text-[9px] font-semibold text-amber-800">{inv.ownerInitials}</div>
                          <span className="text-xs text-neutral-600">{inv.owner.split(" ")[0]}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                          <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><Download className="size-3.5 text-neutral-500" /></button>
                          <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-3.5 text-neutral-500" /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing 1–7 of 28</span>
              <div className="flex items-center gap-1">
                <button className="inline-flex h-7 items-center gap-1 rounded-md border border-neutral-200 px-2 text-xs text-neutral-500 hover:bg-neutral-50"><ChevronLeft className="size-3.5" /> Prev</button>
                {[1,2,3].map((p) => <button key={p} className={`flex size-7 items-center justify-center rounded-md text-xs font-medium ${p===1 ? "bg-neutral-900 text-white" : "border border-neutral-200 text-neutral-600 hover:bg-neutral-50"}`}>{p}</button>)}
                <button className="inline-flex h-7 items-center gap-1 rounded-md border border-neutral-200 px-2 text-xs text-neutral-500 hover:bg-neutral-50">Next <ChevronRight className="size-3.5" /></button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
