import React from "react";
import { useLocation } from "wouter";
import {
  Search, Bell, Plus, Filter, Phone, Mail, MessageSquare, Users,
  CheckCircle2, Clock, AlertTriangle, CalendarClock, ChevronLeft,
  ChevronRight, MoreHorizontal, Pencil, Trash2, RefreshCw, ChevronDown,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type FUType = "Call" | "Email" | "WhatsApp" | "Meeting";
type FUStatus = "Due Today" | "Upcoming" | "Overdue" | "Done";
type FUPriority = "High" | "Normal" | "Low";

type FollowUp = {
  id: string; company: string; initials: string; contact: string;
  type: FUType; status: FUStatus; dueDate: string; dueTime?: string;
  note?: string; owner: string; ownerInitials: string; priority: FUPriority;
  linkedTo: string; linkedId: string;
};

const FUS: FollowUp[] = [
  { id: "FU-208", company: "ABC Exports",       initials: "AE", contact: "Rajesh Kumar",   type: "Call",     status: "Overdue",   dueDate: "5 May",  dueTime: "3:00 PM", note: "Follow up on Quote QT-2024-0047",                 owner: "John Mehta",  ownerInitials: "JM", priority: "High",   linkedTo: "Lead", linkedId: "L-001" },
  { id: "FU-207", company: "Orion Global",       initials: "OG", contact: "M. Iqbal",       type: "Email",    status: "Overdue",   dueDate: "3 May",  dueTime: undefined, note: "Rate update for DEL→FRA lane",                    owner: "John Mehta",  ownerInitials: "JM", priority: "High",   linkedTo: "Lead", linkedId: "L-003" },
  { id: "FU-209", company: "Gulf Fabrics",        initials: "GF", contact: "Noor Al-Hassan", type: "WhatsApp", status: "Due Today",  dueDate: "Today",  dueTime: "5:00 PM", note: "Check if Q-2040 was received & reviewed",         owner: "Priya Rao",   ownerInitials: "PR", priority: "Normal", linkedTo: "Prospect", linkedId: "P-002" },
  { id: "FU-210", company: "Sunrise Steel",       initials: "SS", contact: "Anil Sharma",    type: "Meeting",  status: "Upcoming",  dueDate: "7 May",  dueTime: "11:00 AM",note: "Discuss contract terms for monthly FCL",           owner: "John Mehta",  ownerInitials: "JM", priority: "High",   linkedTo: "Prospect", linkedId: "P-001" },
  { id: "FU-211", company: "Nordic Agro",         initials: "NA", contact: "Erik Strand",    type: "Call",     status: "Upcoming",  dueDate: "9 May",  dueTime: "2:00 PM", note: "Follow up on Q-2039 — any decision on OSL cargo",  owner: "Anita Singh", ownerInitials: "AS", priority: "Normal", linkedTo: "Quote",  linkedId: "3" },
  { id: "FU-212", company: "Sky Logistics",       initials: "SL", contact: "Anita Roy",      type: "Email",    status: "Upcoming",  dueDate: "10 May", dueTime: undefined, note: "Send revised quote with BLR→LHR rates",           owner: "Priya Rao",   ownerInitials: "PR", priority: "Normal", linkedTo: "Lead", linkedId: "L-004" },
  { id: "FU-213", company: "Apex Polymers",       initials: "AP", contact: "Raj Iyer",       type: "Call",     status: "Upcoming",  dueDate: "12 May", dueTime: "10:00 AM",note: "Confirm booking for Q-2035",                      owner: "Priya Rao",   ownerInitials: "PR", priority: "High",   linkedTo: "Quote",  linkedId: "7" },
  { id: "FU-214", company: "Metro Impex",         initials: "MI", contact: "Sunita Desai",   type: "WhatsApp", status: "Upcoming",  dueDate: "14 May", dueTime: undefined, note: "Check if ready to confirm — NYC quote pending",    owner: "Priya Rao",   ownerInitials: "PR", priority: "Low",    linkedTo: "Prospect", linkedId: "P-005" },
  { id: "FU-206", company: "Pacific Movers",      initials: "PM", contact: "K. Tanaka",      type: "Email",    status: "Done",      dueDate: "2 May",  dueTime: undefined, note: "Confirm BK-2043 delivery POD receipt",            owner: "John Mehta",  ownerInitials: "JM", priority: "Normal", linkedTo: "Booking", linkedId: "BK-2043" },
];

const TYPE_CONFIG: Record<FUType, { icon: React.ReactNode; cls: string }> = {
  Call:     { icon: <Phone className="size-3" />,          cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-100" },
  Email:    { icon: <Mail className="size-3" />,           cls: "bg-neutral-100 text-neutral-600" },
  WhatsApp: { icon: <MessageSquare className="size-3" />,  cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" },
  Meeting:  { icon: <Users className="size-3" />,          cls: "bg-violet-50 text-violet-700 ring-1 ring-violet-100" },
};
const STATUS_CONFIG: Record<FUStatus, { cls: string }> = {
  "Due Today": { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200" },
  "Upcoming":  { cls: "bg-blue-50 text-blue-600 ring-1 ring-blue-100" },
  "Overdue":   { cls: "bg-red-50 text-red-700 ring-1 ring-red-200" },
  "Done":      { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" },
};
const PRIORITY_DOT: Record<FUPriority, string> = { High: "bg-red-500", Normal: "bg-neutral-400", Low: "bg-neutral-300" };

const STATUS_TABS: { label: FUStatus | "All"; count: number }[] = [
  { label: "All", count: 9 }, { label: "Overdue", count: 2 }, { label: "Due Today", count: 1 },
  { label: "Upcoming", count: 5 }, { label: "Done", count: 1 },
];

export default function FollowUpsPipeline() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = React.useState<FUStatus | "All">("All");

  const filtered = activeTab === "All" ? FUS : FUS.filter(f => f.status === activeTab);

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search follow-ups…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button onClick={() => navigate("/follow-ups/set-meeting")} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> New Follow-Up</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Follow-Ups</h1>
            <p className="text-sm text-neutral-500 mt-0.5">9 pending · <span className="text-red-600 font-medium">2 overdue</span> · 1 due today</p>
          </div>

          <div className="flex gap-1 border-b border-neutral-200 mb-4">
            {STATUS_TABS.map((tab) => (
              <button key={tab.label} onClick={() => setActiveTab(tab.label as FUStatus | "All")}
                className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition ${activeTab === tab.label ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {tab.label}<span className={`ml-1.5 ${activeTab === tab.label ? "text-neutral-900" : "text-neutral-400"}`}>{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Filter className="size-3.5" /> Filters</button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Type: All <span className="ml-1 text-neutral-400">▾</span></button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Owner: All <span className="ml-1 text-neutral-400">▾</span></button>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="w-10 px-4 py-2.5"><input type="checkbox" className="rounded border-neutral-300" /></th>
                  <th className="text-left font-medium px-2 py-2.5">Company</th>
                  <th className="text-left font-medium px-2 py-2.5">Type</th>
                  <th className="text-left font-medium px-2 py-2.5">Due</th>
                  <th className="text-left font-medium px-2 py-2.5">Note</th>
                  <th className="text-left font-medium px-2 py-2.5">Linked To</th>
                  <th className="text-left font-medium px-2 py-2.5">Status</th>
                  <th className="text-left font-medium px-2 py-2.5">Priority</th>
                  <th className="text-left font-medium px-2 py-2.5">Owner</th>
                  <th className="px-4 py-2.5 w-16" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((fu) => {
                  const tc = TYPE_CONFIG[fu.type];
                  const sc = STATUS_CONFIG[fu.status];
                  return (
                    <tr key={fu.id} className="hover:bg-neutral-50/70 group">
                      <td className="px-4 py-3"><input type="checkbox" className="rounded border-neutral-300" /></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{fu.initials}</div>
                          <div><div className="text-xs font-medium text-neutral-900">{fu.company}</div><div className="text-[11px] text-neutral-400">{fu.contact}</div></div>
                        </div>
                      </td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${tc.cls}`}>{tc.icon} {fu.type}</span></td>
                      <td className="px-2 py-3">
                        <div className={`text-xs font-medium ${fu.status === "Overdue" ? "text-red-600" : fu.status === "Due Today" ? "text-amber-700" : "text-neutral-700"}`}>{fu.dueDate}</div>
                        {fu.dueTime && <div className="text-[11px] text-neutral-400">{fu.dueTime}</div>}
                      </td>
                      <td className="px-2 py-3"><span className="text-xs text-neutral-600 truncate max-w-[200px] block">{fu.note}</span></td>
                      <td className="px-2 py-3">
                        <button onClick={() => navigate(`/${fu.linkedTo.toLowerCase()}s/${fu.linkedId}`)} className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline">
                          {fu.linkedTo} {fu.linkedId}
                        </button>
                      </td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${sc.cls}`}>{fu.status === "Done" ? <CheckCircle2 className="size-3" /> : fu.status === "Overdue" ? <AlertTriangle className="size-3" /> : <Clock className="size-3" />}{fu.status}</span></td>
                      <td className="px-2 py-3"><div className="flex items-center gap-1.5"><div className={`size-2 rounded-full ${PRIORITY_DOT[fu.priority]}`} /><span className="text-xs text-neutral-600">{fu.priority}</span></div></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[9px] font-semibold text-amber-800">{fu.ownerInitials}</div>
                          <span className="text-xs text-neutral-600">{fu.owner.split(" ")[0]}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                          <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><CheckCircle2 className="size-3.5 text-neutral-500" /></button>
                          <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-3.5 text-neutral-500" /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing {filtered.length} of 9</span>
              <div className="flex items-center gap-1">
                <button className="inline-flex h-7 items-center gap-1 rounded-md border border-neutral-200 px-2 text-xs text-neutral-500 hover:bg-neutral-50"><ChevronLeft className="size-3.5" /> Prev</button>
                <button className="flex size-7 items-center justify-center rounded-md text-xs font-medium bg-neutral-900 text-white">1</button>
                <button className="inline-flex h-7 items-center gap-1 rounded-md border border-neutral-200 px-2 text-xs text-neutral-500 hover:bg-neutral-50">Next <ChevronRight className="size-3.5" /></button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
