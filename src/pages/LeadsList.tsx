import React from "react";
import { useLocation } from "wouter";
import {
  Ship, Plane, Search, Filter, Plus, ChevronLeft, ChevronRight,
  MoreHorizontal, ExternalLink, Bell, CalendarClock, TrendingUp,
  FileText, Package2, UserRound, BarChart2, ArrowUpFromLine,
  ArrowDownToLine, Phone, Mail, MessageSquare, Pencil, Star,
  Trash2, Copy, TrendingDown, Zap, X,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type LeadStatus = "Inquiry" | "Quoted" | "Negotiation" | "Follow-Up Overdue" | "Booked" | "Draft";
type ShipmentType = "Import" | "Export";
type Mode = "Sea" | "Air";

type Lead = {
  id: string; initials: string; company: string; contact: string;
  type: ShipmentType; mode: Mode; pol: string; pod: string;
  commodity: string; status: LeadStatus; nextFollowUp: string;
  overdue?: boolean; incharge: string; inchargeInitials: string; inchargeColor: string;
};

const LEADS: Lead[] = [
  { id: "L-001", initials: "AE", company: "ABC Exports", contact: "Rajesh Kumar", type: "Export", mode: "Air", pol: "BOM", pod: "DXB", commodity: "Textiles", status: "Quoted", nextFollowUp: "Today", incharge: "John Mehta", inchargeInitials: "JM", inchargeColor: "bg-amber-100 text-amber-800" },
  { id: "L-002", initials: "DT", company: "Delta Traders", contact: "Sneha Patel", type: "Import", mode: "Sea", pol: "JNPT", pod: "NYC", commodity: "Machinery", status: "Inquiry", nextFollowUp: "Tomorrow", incharge: "Priya Rao", inchargeInitials: "PR", inchargeColor: "bg-violet-100 text-violet-800" },
  { id: "L-003", initials: "OG", company: "Orion Global", contact: "M. Iqbal", type: "Export", mode: "Air", pol: "DEL", pod: "FRA", commodity: "Electronics", status: "Follow-Up Overdue", nextFollowUp: "2 days ago", overdue: true, incharge: "John Mehta", inchargeInitials: "JM", inchargeColor: "bg-amber-100 text-amber-800" },
  { id: "L-004", initials: "SL", company: "Sky Logistics", contact: "Anita Roy", type: "Export", mode: "Air", pol: "BLR", pod: "LHR", commodity: "Pharma", status: "Negotiation", nextFollowUp: "Fri 25", incharge: "Priya Rao", inchargeInitials: "PR", inchargeColor: "bg-violet-100 text-violet-800" },
  { id: "L-005", initials: "PM", company: "Pacific Movers", contact: "K. Tanaka", type: "Export", mode: "Sea", pol: "MAA", pod: "SIN", commodity: "Auto Parts", status: "Booked", nextFollowUp: "—", incharge: "John Mehta", inchargeInitials: "JM", inchargeColor: "bg-amber-100 text-amber-800" },
  { id: "L-006", initials: "NF", company: "Nordic Freight", contact: "Erik Lund", type: "Import", mode: "Sea", pol: "MUN", pod: "OSL", commodity: "Steel", status: "Draft", nextFollowUp: "Mon 4 May", incharge: "Anita Singh", inchargeInitials: "AS", inchargeColor: "bg-emerald-100 text-emerald-800" },
  { id: "L-007", initials: "SA", company: "Sunrise Apparel", contact: "Vivek Joshi", type: "Export", mode: "Air", pol: "DEL", pod: "JFK", commodity: "Garments", status: "Quoted", nextFollowUp: "Tomorrow", incharge: "Priya Rao", inchargeInitials: "PR", inchargeColor: "bg-violet-100 text-violet-800" },
  { id: "L-008", initials: "CS", company: "Continental Steel", contact: "G. Müller", type: "Import", mode: "Sea", pol: "JNPT", pod: "HAM", commodity: "Steel Coils", status: "Inquiry", nextFollowUp: "Wed 30", incharge: "John Mehta", inchargeInitials: "JM", inchargeColor: "bg-amber-100 text-amber-800" },
  { id: "L-009", initials: "QL", company: "Quickship LLC", contact: "anonymous", type: "Import", mode: "Air", pol: "—", pod: "—", commodity: "—", status: "Inquiry", nextFollowUp: "—", incharge: "—", inchargeInitials: "—", inchargeColor: "bg-neutral-100 text-neutral-500" },
];

const STATUS_CONFIG: Record<LeadStatus, { label: string; cls: string }> = {
  Inquiry:             { label: "Inquiry",          cls: "bg-slate-100 text-slate-600" },
  Quoted:              { label: "Quoted",            cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200" },
  Negotiation:         { label: "Negotiation",       cls: "bg-violet-50 text-violet-700 ring-1 ring-violet-200" },
  "Follow-Up Overdue": { label: "Follow-Up Overdue", cls: "bg-red-50 text-red-700 ring-1 ring-red-200" },
  Booked:              { label: "Booked",            cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" },
  Draft:               { label: "Draft",             cls: "bg-neutral-100 text-neutral-500" },
};

const QUALITY_TABS = [
  { label: "All", count: 142, active: true }, { label: "Hot", count: 18 }, { label: "Warm", count: 47 },
  { label: "Cold", count: 31 }, { label: "Potential", count: 23 }, { label: "Junk", count: 8 },
  { label: "Inquiry", count: 42 }, { label: "Quoted", count: 28 }, { label: "Booked", count: 9 }, { label: "Overdue", count: 4 },
];

function StatusBadge({ status }: { status: LeadStatus }) {
  const cfg = STATUS_CONFIG[status];
  return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${cfg.cls}`}>{cfg.label}</span>;
}
function ModeChip({ mode }: { mode: Mode }) {
  return mode === "Sea"
    ? <span className="inline-flex items-center gap-1 text-xs text-blue-600"><Ship className="size-3.5" /> Sea</span>
    : <span className="inline-flex items-center gap-1 text-xs text-sky-600"><Plane className="size-3.5" /> Air</span>;
}
function TypeBadge({ type }: { type: ShipmentType }) {
  return type === "Export"
    ? <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><ArrowUpFromLine className="size-2.5" /> Export</span>
    : <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 ring-1 ring-blue-100"><ArrowDownToLine className="size-2.5" /> Import</span>;
}

function LeadRowMenu({ onClose }: { onClose: () => void }) {
  const groups = [
    [{ icon: ExternalLink, label: "View Lead Detail" }, { icon: Pencil, label: "Edit Lead" }, { icon: Copy, label: "Duplicate Lead" }],
    [{ icon: CalendarClock, label: "Schedule Follow-Up" }, { icon: Zap, label: "Schedule Nudge" }, { icon: Phone, label: "Log a Call" }, { icon: Mail, label: "Send Email" }, { icon: MessageSquare, label: "Send WhatsApp" }],
    [{ icon: FileText, label: "Create Quote" }, { icon: TrendingUp, label: "Move to Prospects" }, { icon: UserRound, label: "Change In-Charge" }, { icon: Star, label: "Change Status" }],
    [{ icon: TrendingDown, label: "Mark as Junk", danger: true }, { icon: Trash2, label: "Delete Lead", danger: true }],
  ];
  return (
    <div className="absolute right-0 top-8 z-50 w-52 rounded-xl border border-neutral-200 bg-white shadow-2xl py-1 text-sm" style={{ boxShadow: "0 8px 32px 0 rgba(0,0,0,0.14)" }}>
      {groups.map((grp, gi) => (
        <React.Fragment key={gi}>
          {gi > 0 && <div className="border-t border-neutral-100 mx-2 my-1" />}
          <div className="px-2 py-0.5">
            {grp.map((item) => (
              <button key={item.label} onClick={onClose} className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition ${item.danger ? "text-red-600 hover:bg-red-50" : "text-neutral-700 hover:bg-neutral-100"}`}>
                <item.icon className="size-3.5 shrink-0" />{item.label}
              </button>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function LeadsList() {
  const [, navigate] = useLocation();
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpenMenuId(null);
    }
    if (openMenuId) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [openMenuId]);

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
            <button className="relative p-2 rounded-lg hover:bg-neutral-100">
              <Bell className="size-4 text-neutral-600" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <button onClick={() => navigate("/leads/new")} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800">
              <Plus className="size-4" /> Create Lead
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Leads</h1>
            <p className="text-sm text-neutral-500 mt-0.5">142 leads · 18 added this week</p>
          </div>

          <div className="flex gap-1 border-b border-neutral-200 mb-4 overflow-x-auto">
            {QUALITY_TABS.map((tab) => (
              <button key={tab.label} className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition ${tab.active ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {tab.label}<span className={`ml-1.5 ${tab.active ? "text-neutral-900" : "text-neutral-400"}`}>{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50">
              <Filter className="size-3.5" /> Filters<span className="ml-0.5 flex size-4 items-center justify-center rounded-full bg-neutral-900 text-[9px] font-bold text-white">2</span>
            </button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Mode: All <span className="ml-1 text-neutral-400">▾</span></button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Date: This month <span className="ml-1 text-neutral-400">▾</span></button>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => navigate("/leads/import")} className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">↑ Import</button>
              <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">↓ Export</button>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="w-10 px-4 py-2.5"><input type="checkbox" className="rounded border-neutral-300" /></th>
                  <th className="text-left font-medium px-2 py-2.5">Company</th>
                  <th className="text-left font-medium px-2 py-2.5">Type</th>
                  <th className="text-left font-medium px-2 py-2.5">Mode</th>
                  <th className="text-left font-medium px-2 py-2.5">POL</th>
                  <th className="text-left font-medium px-2 py-2.5">POD</th>
                  <th className="text-left font-medium px-2 py-2.5">Commodity</th>
                  <th className="text-left font-medium px-2 py-2.5">Status</th>
                  <th className="text-left font-medium px-2 py-2.5 whitespace-nowrap">Next Follow-Up</th>
                  <th className="text-left font-medium px-2 py-2.5 whitespace-nowrap">In-Charge</th>
                  <th className="px-4 py-2.5 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {LEADS.map((lead) => (
                  <tr key={lead.id} onClick={() => navigate(`/leads/${lead.id}`)} className="hover:bg-neutral-50/70 cursor-pointer group">
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="rounded border-neutral-300" /></td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{lead.initials}</div>
                        <div>
                          <div className="text-sm font-medium text-neutral-900">{lead.company}</div>
                          <div className="text-[11px] text-neutral-400 mt-0.5">{lead.contact}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-3"><TypeBadge type={lead.type} /></td>
                    <td className="px-2 py-3"><ModeChip mode={lead.mode} /></td>
                    <td className="px-2 py-3"><span className="font-mono text-xs font-semibold text-neutral-800">{lead.pol}</span></td>
                    <td className="px-2 py-3"><span className="font-mono text-xs font-semibold text-neutral-800">{lead.pod}</span></td>
                    <td className="px-2 py-3"><span className="text-xs text-neutral-600">{lead.commodity}</span></td>
                    <td className="px-2 py-3"><StatusBadge status={lead.status} /></td>
                    <td className="px-2 py-3"><span className={`text-sm ${lead.overdue ? "text-red-600 font-semibold" : "text-neutral-700"}`}>{lead.nextFollowUp}</span></td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${lead.inchargeColor}`}>{lead.inchargeInitials}</div>
                        <span className="text-xs text-neutral-600 whitespace-nowrap">{lead.incharge.split(" ")[0]}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <div className={`flex items-center gap-1 transition ${openMenuId === lead.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                        <button onClick={() => navigate(`/leads/${lead.id}`)} className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ExternalLink className="size-3.5 text-neutral-500" /></button>
                        <div className="relative" ref={openMenuId === lead.id ? menuRef : null}>
                          <button onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === lead.id ? null : lead.id); }}
                            className={`flex size-7 items-center justify-center rounded-lg border bg-white transition ${openMenuId === lead.id ? "border-neutral-400 bg-neutral-100" : "border-neutral-200 hover:bg-neutral-50"}`}>
                            <MoreHorizontal className="size-3.5 text-neutral-500" />
                          </button>
                          {openMenuId === lead.id && <LeadRowMenu onClose={() => setOpenMenuId(null)} />}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing 1–9 of 142 · Bulk: <button className="underline text-neutral-600 hover:text-neutral-900">Mark Junk</button> · <button className="underline text-neutral-600 hover:text-neutral-900">Mark Potential</button></span>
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
