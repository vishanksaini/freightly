import { useState } from "react";
import { useLocation } from "wouter";
import {
  Anchor, Search, Plus, ChevronDown, Ship, Plane, Truck, AlertTriangle,
  CheckCircle2, Clock, XCircle, LayoutGrid, Users, FileText, Bell, Briefcase,
  ArrowRight, ChevronRight, Building2, Container, Hash, UserCircle,
  ArrowUpRight, Package, X,
} from "lucide-react";

type JobStatus = "Booking Pending" | "In Transit" | "On Hold" | "Delivered" | "Closed" | "Cancelled" | "Customs Clearance" | "Booking Revalidated" | "Cargo Ready" | "Picked Up";
type JobType = "Export" | "Import";
type Mode = "Sea" | "Air" | "Road";

type Job = {
  id: string; type: JobType; client: string; pol: string; pod: string;
  carrier: string; status: JobStatus; etd: string; eta: string; owner: string;
  delayed?: boolean; mode: Mode;
};

const JOBS: Job[] = [
  { id: "JOB-2041", type: "Export", client: "Aurora Trading",    pol: "JNPT",    pod: "Long Beach", carrier: "Maersk / BK-2041",          status: "In Transit",         etd: "12 May 2026", eta: "28 May 2026", owner: "Priya N.", mode: "Sea" },
  { id: "JOB-2042", type: "Export", client: "Continental Steel", pol: "INMAA",   pod: "Hamburg",    carrier: "—",                          status: "Booking Pending",    etd: "—",           eta: "—",           owner: "Raj K.",   mode: "Sea" },
  { id: "JOB-2038", type: "Import", client: "Vertex Pharma",     pol: "Shanghai", pod: "INNSA",     carrier: "Hapag-Lloyd / BK-2038",      status: "On Hold",            etd: "2 May 2026",  eta: "18 May 2026", owner: "Anita S.", delayed: true, mode: "Sea" },
  { id: "JOB-2039", type: "Import", client: "ABC Exports",       pol: "Felixstowe",pod: "INMAA",    carrier: "ONE Line / BK-2039",         status: "Customs Clearance",  etd: "28 Apr 2026", eta: "14 May 2026", owner: "Priya N.", mode: "Sea" },
  { id: "JOB-2043", type: "Export", client: "Sunrise Apparel",   pol: "INHYD",   pod: "Rotterdam",  carrier: "Maersk / BK-2043-R",         status: "Booking Revalidated",etd: "19 May 2026", eta: "5 Jun 2026",  owner: "Raj K.",   mode: "Sea" },
  { id: "JOB-2031", type: "Export", client: "Greenhill Foods",   pol: "INMAA",   pod: "Dubai",      carrier: "Emirates SkyCargo / AWB 176-9988", status: "Closed",      etd: "1 Apr 2026",  eta: "3 Apr 2026",  owner: "Anita S.", mode: "Air" },
  { id: "JOB-2044", type: "Import", client: "Delta Machinery",   pol: "Hamburg", pod: "JNPT",       carrier: "MSC / BK-2044",              status: "Cargo Ready",        etd: "22 May 2026", eta: "10 Jun 2026", owner: "Priya N.", mode: "Sea" },
  { id: "JOB-2045", type: "Export", client: "SkyTex Garments",   pol: "INCCU",   pod: "New York",   carrier: "Qatar Airways / AWB 157-4421", status: "Picked Up",       etd: "15 May 2026", eta: "16 May 2026", owner: "Raj K.",   mode: "Air" },
];

const STATUS_MAP: Record<JobStatus, string> = {
  "In Transit":          "bg-blue-50 text-blue-700 ring-blue-200",
  "Booking Pending":     "bg-amber-50 text-amber-700 ring-amber-200",
  "On Hold":             "bg-red-50 text-red-700 ring-red-200",
  "Delivered":           "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Closed":              "bg-slate-100 text-slate-600 ring-slate-200",
  "Cancelled":           "bg-red-50 text-red-700 ring-red-200",
  "Customs Clearance":   "bg-violet-50 text-violet-700 ring-violet-200",
  "Booking Revalidated": "bg-amber-50 text-amber-700 ring-amber-200",
  "Cargo Ready":         "bg-teal-50 text-teal-700 ring-teal-200",
  "Picked Up":           "bg-sky-50 text-sky-700 ring-sky-200",
};

const KPI = [
  { label: "Active Jobs",  value: 14, color: "text-blue-600"    },
  { label: "In Transit",   value: 6,  color: "text-sky-600"     },
  { label: "On Hold",      value: 2,  color: "text-red-600"     },
  { label: "Closed (May)", value: 4,  color: "text-emerald-600" },
];

const NAV = [
  { icon: LayoutGrid, label: "Dashboard", path: "/" },
  { icon: Users,      label: "Leads",     path: "/leads" },
  { icon: FileText,   label: "Quotes",    path: "/quotes" },
  { icon: Package,    label: "Bookings",  path: "/bookings" },
  { icon: Briefcase,  label: "Jobs",      path: "/jobs", active: true },
  { icon: Bell,       label: "Follow-Ups",path: "/follow-ups" },
  { icon: Building2,  label: "Clients",   path: "/clients" },
  { icon: FileText,   label: "Invoices",  path: "/invoices" },
];

function ModeIcon({ mode }: { mode: Mode }) {
  if (mode === "Air") return <Plane className="size-3.5 text-sky-500" />;
  if (mode === "Road") return <Truck className="size-3.5 text-amber-500" />;
  return <Ship className="size-3.5 text-blue-500" />;
}

export default function JobsList() {
  const [, navigate] = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 font-['Inter'] overflow-hidden">
      {/* Icon-only sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-16 flex-col items-center gap-1 bg-slate-900 py-4">
        <div className="mb-4 flex size-9 items-center justify-center rounded-xl bg-white/10">
          <Anchor className="size-5 text-white" />
        </div>
        {NAV.map(({ icon: Icon, label, active, path }) => (
          <button key={label} title={label} onClick={() => navigate(path)}
            className={`flex size-10 items-center justify-center rounded-xl transition ${active ? "bg-white/20 text-white" : "text-slate-400 hover:bg-white/10 hover:text-white"}`}>
            <Icon className="size-5" />
          </button>
        ))}
      </aside>

      <div className="ml-16 flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-6 shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold text-slate-900">Jobs</h1>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">{JOBS.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 w-64">
              <Search className="size-3.5 text-slate-400" />
              <span className="text-xs text-slate-400">Search jobs…</span>
            </div>
            <button className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
              Status <ChevronDown className="size-3.5" />
            </button>
            <button onClick={() => navigate("/bookings/new")} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800">
              <Plus className="size-3.5" /> New Job
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div className="flex gap-4 border-b border-slate-200 bg-white px-6 py-3 shrink-0">
          {KPI.map(({ label, value, color }) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <span className={`text-xl font-bold ${color}`}>{value}</span>
              <span className="text-xs text-slate-500">{label}</span>
            </div>
          ))}
        </div>

        {/* Jobs table */}
        <div className="flex-1 overflow-auto px-6 py-4">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="text-left font-medium px-4 py-3">Job ID</th>
                  <th className="text-left font-medium px-2 py-3">Client</th>
                  <th className="text-left font-medium px-2 py-3">Mode</th>
                  <th className="text-left font-medium px-2 py-3">Route</th>
                  <th className="text-left font-medium px-2 py-3">Carrier / Booking</th>
                  <th className="text-left font-medium px-2 py-3">ETD</th>
                  <th className="text-left font-medium px-2 py-3">ETA</th>
                  <th className="text-left font-medium px-2 py-3">Status</th>
                  <th className="text-left font-medium px-2 py-3">Owner</th>
                  <th className="px-4 py-3 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {JOBS.map((job) => (
                  <tr key={job.id} onClick={() => navigate(`/jobs/${job.id}`)} className="hover:bg-slate-50/70 cursor-pointer group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-slate-900">{job.id}</span>
                        <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${job.type === "Export" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"}`}>{job.type}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3"><span className="text-xs font-medium text-slate-800">{job.client}</span></td>
                    <td className="px-2 py-3"><ModeIcon mode={job.mode} /></td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-1 font-mono text-xs font-semibold text-slate-800">
                        <span>{job.pol}</span><ArrowRight className="size-3 text-slate-300" /><span>{job.pod}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3"><span className="text-xs text-slate-600 truncate max-w-[180px] block">{job.carrier}</span></td>
                    <td className="px-2 py-3"><span className={`text-xs ${job.delayed ? "text-red-600 font-semibold" : "text-slate-600"}`}>{job.etd}</span></td>
                    <td className="px-2 py-3"><span className="text-xs text-slate-600">{job.eta}</span></td>
                    <td className="px-2 py-3">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${STATUS_MAP[job.status]}`}>{job.status}</span>
                      {job.delayed && <span className="ml-1 inline-flex items-center gap-0.5 text-[10px] text-red-600"><AlertTriangle className="size-2.5" /> Delayed</span>}
                    </td>
                    <td className="px-2 py-3"><span className="text-xs text-slate-600">{job.owner}</span></td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => navigate(`/jobs/${job.id}`)} className="flex size-7 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 opacity-0 group-hover:opacity-100 transition">
                        <ArrowUpRight className="size-3.5 text-slate-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
