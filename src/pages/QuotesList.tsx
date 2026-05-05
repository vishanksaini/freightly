import React from "react";
import { useLocation } from "wouter";
import {
  Search, Bell, Plus, Filter, Ship, Plane, ChevronLeft, ChevronRight,
  MoreHorizontal, ExternalLink, Pencil, Copy, Send, CheckCircle2, XCircle,
  RefreshCw, Trash2, Eye, Download, FileCheck, ClipboardList,
  ArrowUpFromLine, ArrowDownToLine, Clock, AlertTriangle,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type QuoteStatus = "Draft" | "Sent" | "Accepted" | "Declined" | "Expired";
type Mode = "Sea" | "Air";
type ShipmentType = "Export" | "Import";
type Quote = {
  id: string; quoteRef: string; company: string; contact: string; initials: string;
  type: ShipmentType; mode: Mode; pol: string; pod: string; carrier: string;
  amount: string; validTill: string; overdue?: boolean; status: QuoteStatus;
  owner: string; ownerInitials: string; ownerColor: string;
};

const QUOTES: Quote[] = [
  { id: "1", quoteRef: "Q-2041", company: "Sunrise Steel",   contact: "Anil Sharma",    initials: "SS", type: "Export", mode: "Sea", pol: "JNPT", pod: "DXB", carrier: "Maersk",    amount: "$1,200", validTill: "10 May 2025", status: "Sent",     owner: "John Mehta",  ownerInitials: "JM", ownerColor: "bg-orange-200 text-orange-900" },
  { id: "2", quoteRef: "Q-2040", company: "Gulf Fabrics",    contact: "Noor Al-Hassan", initials: "GF", type: "Import", mode: "Air", pol: "DXB",  pod: "BOM", carrier: "Emirates",  amount: "$3,400", validTill: "8 May 2025",  status: "Accepted", owner: "Priya Rao",   ownerInitials: "PR", ownerColor: "bg-violet-200 text-violet-900" },
  { id: "3", quoteRef: "Q-2039", company: "Nordic Agro",     contact: "Erik Strand",    initials: "NA", type: "Export", mode: "Sea", pol: "MAA",  pod: "OSL", carrier: "Hapag",     amount: "$4,820", validTill: "6 May 2025",  status: "Draft",    owner: "Anita Singh", ownerInitials: "AS", ownerColor: "bg-emerald-200 text-emerald-900" },
  { id: "4", quoteRef: "Q-2038", company: "Horizon Exports", contact: "Vivek Nair",     initials: "HX", type: "Export", mode: "Air", pol: "DEL",  pod: "FRA", carrier: "Lufthansa", amount: "$980",   validTill: "3 May 2025",  status: "Expired", overdue: true, owner: "John Mehta",  ownerInitials: "JM", ownerColor: "bg-orange-200 text-orange-900" },
  { id: "5", quoteRef: "Q-2037", company: "Metro Impex",     contact: "Sunita Desai",   initials: "MI", type: "Import", mode: "Sea", pol: "JNPT", pod: "NYC", carrier: "ONE",       amount: "$2,150", validTill: "15 May 2025", status: "Sent",     owner: "Priya Rao",   ownerInitials: "PR", ownerColor: "bg-violet-200 text-violet-900" },
  { id: "6", quoteRef: "Q-2036", company: "Blue Marble Co.", contact: "K. Watanabe",    initials: "BM", type: "Export", mode: "Sea", pol: "BOM",  pod: "SIN", carrier: "Maersk",    amount: "$3,250", validTill: "20 May 2025", status: "Draft",    owner: "Anita Singh", ownerInitials: "AS", ownerColor: "bg-emerald-200 text-emerald-900" },
  { id: "7", quoteRef: "Q-2035", company: "Apex Polymers",   contact: "Raj Iyer",       initials: "AP", type: "Export", mode: "Sea", pol: "JNPT", pod: "HAM", carrier: "Hapag",     amount: "$8,900", validTill: "18 May 2025", status: "Accepted", owner: "Priya Rao",   ownerInitials: "PR", ownerColor: "bg-violet-200 text-violet-900" },
  { id: "8", quoteRef: "Q-2034", company: "Laurel Trading",  contact: "Pooja Mehta",    initials: "LT", type: "Import", mode: "Air", pol: "BOM",  pod: "LHR", carrier: "Emirates",  amount: "$2,100", validTill: "2 May 2025",  status: "Declined", overdue: true, owner: "John Mehta",  ownerInitials: "JM", ownerColor: "bg-orange-200 text-orange-900" },
  { id: "9", quoteRef: "Q-2033", company: "ClearPath Cargo", contact: "Imran Sheikh",   initials: "CP", type: "Export", mode: "Sea", pol: "BOM",  pod: "FRA", carrier: "MSC",       amount: "$2,700", validTill: "22 May 2025", status: "Sent",     owner: "Anita Singh", ownerInitials: "AS", ownerColor: "bg-emerald-200 text-emerald-900" },
];

const STATUS_CONFIG: Record<QuoteStatus, { cls: string; icon: React.ReactNode }> = {
  Draft:    { cls: "bg-neutral-100 text-neutral-600",                      icon: <Pencil className="size-3" /> },
  Sent:     { cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",        icon: <Send className="size-3" /> },
  Accepted: { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100", icon: <CheckCircle2 className="size-3" /> },
  Declined: { cls: "bg-red-50 text-red-700 ring-1 ring-red-100",           icon: <XCircle className="size-3" /> },
  Expired:  { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",     icon: <AlertTriangle className="size-3" /> },
};

const STATUS_TABS = [
  { label: "All", count: 58, active: true }, { label: "Draft", count: 12 }, { label: "Sent", count: 23 },
  { label: "Accepted", count: 14 }, { label: "Declined", count: 5 }, { label: "Expired", count: 4 },
];

const MENU_GROUPS = [
  [{ icon: Eye, label: "View Quote" }, { icon: Pencil, label: "Edit Quote" }, { icon: Copy, label: "Duplicate Quote" }, { icon: Download, label: "Download PDF" }],
  [{ icon: Send, label: "Send to Client" }, { icon: RefreshCw, label: "Revise Quote" }, { icon: FileCheck, label: "Mark as Accepted" }, { icon: XCircle, label: "Mark as Declined" }],
  [{ icon: ClipboardList, label: "Convert to Booking" }, { icon: ClipboardList, label: "Link to Lead" }],
  [{ icon: Trash2, label: "Delete Quote", danger: true }],
];

export default function QuotesList() {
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
            <span className="text-sm text-neutral-400">Search quotes…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button onClick={() => navigate("/quotes/new")} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> New Quote</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Quotes</h1>
            <p className="text-sm text-neutral-500 mt-0.5">58 quotes · Active pipeline value <span className="font-semibold text-neutral-800">$94,200</span></p>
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
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Mode: All <span className="ml-1 text-neutral-400">▾</span></button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Owner: All <span className="ml-1 text-neutral-400">▾</span></button>
            <div className="ml-auto"><button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50"><Download className="size-3.5" /> Export</button></div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="w-10 px-4 py-2.5"><input type="checkbox" className="rounded border-neutral-300" /></th>
                  <th className="text-left font-medium px-2 py-2.5 whitespace-nowrap">Quote #</th>
                  <th className="text-left font-medium px-2 py-2.5">Lead / Contact</th>
                  <th className="text-left font-medium px-2 py-2.5">Mode</th>
                  <th className="text-left font-medium px-2 py-2.5">Route</th>
                  <th className="text-left font-medium px-2 py-2.5">Carrier</th>
                  <th className="text-right font-medium px-2 py-2.5">Amount</th>
                  <th className="text-left font-medium px-2 py-2.5 whitespace-nowrap">Valid Till</th>
                  <th className="text-left font-medium px-2 py-2.5">Status</th>
                  <th className="text-left font-medium px-2 py-2.5">Owner</th>
                  <th className="px-4 py-2.5 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {QUOTES.map((q) => {
                  const sc = STATUS_CONFIG[q.status];
                  return (
                    <tr key={q.id} onClick={() => navigate(`/quotes/${q.id}`)} className="hover:bg-neutral-50/70 cursor-pointer group">
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="rounded border-neutral-300" /></td>
                      <td className="px-2 py-3"><span className="font-mono text-xs font-semibold text-neutral-800">{q.quoteRef}</span></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{q.initials}</div>
                          <div><div className="text-sm font-medium text-neutral-900">{q.company}</div><div className="text-[11px] text-neutral-400 mt-0.5">{q.contact}</div></div>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex flex-col gap-1">
                          <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold w-fit ${q.type === "Export" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" : "bg-blue-50 text-blue-700 ring-1 ring-blue-100"}`}>
                            {q.type === "Export" ? <ArrowUpFromLine className="size-2.5" /> : <ArrowDownToLine className="size-2.5" />}{q.type}
                          </span>
                          <span className={`inline-flex items-center gap-1 text-[11px] ${q.mode === "Sea" ? "text-blue-600" : "text-sky-600"}`}>
                            {q.mode === "Sea" ? <Ship className="size-3" /> : <Plane className="size-3" />}{q.mode}
                          </span>
                        </div>
                      </td>
                      <td className="px-2 py-3"><div className="flex items-center gap-1 font-mono text-xs font-semibold text-neutral-800"><span>{q.pol}</span><span className="text-neutral-300 font-sans">→</span><span>{q.pod}</span></div></td>
                      <td className="px-2 py-3"><span className="text-xs text-neutral-700">{q.carrier}</span></td>
                      <td className="px-2 py-3 text-right"><span className="text-sm font-semibold text-neutral-900">{q.amount}</span></td>
                      <td className="px-2 py-3"><div className={`flex items-center gap-1 text-xs ${q.overdue ? "text-red-600 font-semibold" : "text-neutral-600"}`}>{q.overdue ? <AlertTriangle className="size-3" /> : <Clock className="size-3 text-neutral-400" />}{q.validTill}</div></td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${sc.cls}`}>{sc.icon} {q.status}</span></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${q.ownerColor}`}>{q.ownerInitials}</div>
                          <span className="text-xs text-neutral-600 whitespace-nowrap">{q.owner.split(" ")[0]}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className={`flex items-center gap-1 transition ${openMenuId === q.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                          <button onClick={() => navigate(`/quotes/${q.id}`)} className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ExternalLink className="size-3.5 text-neutral-500" /></button>
                          <div className="relative" ref={openMenuId === q.id ? menuRef : null}>
                            <button onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === q.id ? null : q.id); }}
                              className={`flex size-7 items-center justify-center rounded-lg border bg-white transition ${openMenuId === q.id ? "border-neutral-400 bg-neutral-100" : "border-neutral-200 hover:bg-neutral-50"}`}>
                              <MoreHorizontal className="size-3.5 text-neutral-500" />
                            </button>
                            {openMenuId === q.id && (
                              <div className="absolute right-0 top-8 z-50 w-52 rounded-xl border border-neutral-200 bg-white py-1" style={{ boxShadow: "0 8px 32px 0 rgba(0,0,0,0.14)" }}>
                                {MENU_GROUPS.map((grp, gi) => (
                                  <React.Fragment key={gi}>
                                    {gi > 0 && <div className="border-t border-neutral-100 mx-2 my-1" />}
                                    <div className="px-2 py-0.5">
                                      {grp.map((item) => (
                                        <button key={item.label} onClick={() => setOpenMenuId(null)}
                                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition ${item.danger ? "text-red-600 hover:bg-red-50" : "text-neutral-700 hover:bg-neutral-100"}`}>
                                          <item.icon className="size-3.5 shrink-0" />{item.label}
                                        </button>
                                      ))}
                                    </div>
                                  </React.Fragment>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing 1–9 of 58</span>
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
