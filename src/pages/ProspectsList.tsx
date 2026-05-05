import React from "react";
import { useLocation } from "wouter";
import {
  Search, Filter, Plus, Bell, Ship, Plane, ArrowUpFromLine, ArrowDownToLine,
  ChevronLeft, ChevronRight, MoreHorizontal, ExternalLink, Phone, Mail,
  MessageSquare, Pencil, Star, Trash2, TrendingDown, Zap, FileOutput,
  UserCheck, RefreshCw, Copy, Flame, Snowflake, TrendingUp, CalendarClock,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type ProspectQuality = "Hot" | "Warm" | "Cold" | "Potential";
type ShipmentType = "Export" | "Import";
type Mode = "Sea" | "Air";
type Source = "Referral" | "Website" | "Cold Call" | "Trade Show" | "LinkedIn" | "Walk-in";

type Prospect = {
  id: string; initials: string; company: string; contact: string;
  source: Source; type: ShipmentType; mode: Mode; pol: string; pod: string;
  quality: ProspectQuality; score: number; nextNudge: string;
  nudgeType: "Call" | "Email" | "WhatsApp" | "Meeting"; nudgeOverdue?: boolean;
  owner: string; ownerInitials: string; ownerColor: string; estRevenue: string;
};

const PROSPECTS: Prospect[] = [
  { id: "P-001", initials: "SS", company: "Sunrise Steel", contact: "Anil Sharma", source: "Referral", type: "Export", mode: "Sea", pol: "JNPT", pod: "DXB", quality: "Hot", score: 91, nextNudge: "Today 3 PM", nudgeType: "Call", nudgeOverdue: true, owner: "John Mehta", ownerInitials: "JM", ownerColor: "bg-orange-200 text-orange-900", estRevenue: "$48K" },
  { id: "P-002", initials: "GF", company: "Gulf Fabrics", contact: "Noor Al-Hassan", source: "LinkedIn", type: "Import", mode: "Air", pol: "DXB", pod: "BOM", quality: "Warm", score: 74, nextNudge: "Tomorrow", nudgeType: "Email", owner: "Priya Rao", ownerInitials: "PR", ownerColor: "bg-violet-200 text-violet-900", estRevenue: "$22K" },
  { id: "P-003", initials: "NA", company: "Nordic Agro", contact: "Erik Strand", source: "Trade Show", type: "Export", mode: "Sea", pol: "MAA", pod: "OSL", quality: "Warm", score: 68, nextNudge: "Fri 9 May", nudgeType: "Call", owner: "Anita Singh", ownerInitials: "AS", ownerColor: "bg-emerald-200 text-emerald-900", estRevenue: "$31K" },
  { id: "P-004", initials: "HX", company: "Horizon Exports", contact: "Vivek Nair", source: "Cold Call", type: "Export", mode: "Air", pol: "DEL", pod: "FRA", quality: "Hot", score: 85, nextNudge: "Mon 12 May", nudgeType: "Meeting", owner: "John Mehta", ownerInitials: "JM", ownerColor: "bg-orange-200 text-orange-900", estRevenue: "$19K" },
  { id: "P-005", initials: "MI", company: "Metro Impex", contact: "Sunita Desai", source: "Website", type: "Import", mode: "Sea", pol: "JNPT", pod: "NYC", quality: "Potential", score: 55, nextNudge: "Wed 14 May", nudgeType: "Email", owner: "Priya Rao", ownerInitials: "PR", ownerColor: "bg-violet-200 text-violet-900", estRevenue: "$14K" },
  { id: "P-006", initials: "BM", company: "Blue Marble Co.", contact: "K. Watanabe", source: "Referral", type: "Export", mode: "Sea", pol: "BOM", pod: "SIN", quality: "Warm", score: 71, nextNudge: "Fri 16 May", nudgeType: "WhatsApp", owner: "Anita Singh", ownerInitials: "AS", ownerColor: "bg-emerald-200 text-emerald-900", estRevenue: "$27K" },
  { id: "P-007", initials: "LT", company: "Laurel Trading", contact: "Pooja Mehta", source: "Walk-in", type: "Import", mode: "Air", pol: "BOM", pod: "LHR", quality: "Cold", score: 38, nextNudge: "—", nudgeType: "Email", owner: "John Mehta", ownerInitials: "JM", ownerColor: "bg-orange-200 text-orange-900", estRevenue: "$9K" },
  { id: "P-008", initials: "AP", company: "Apex Polymers", contact: "Raj Iyer", source: "LinkedIn", type: "Export", mode: "Sea", pol: "JNPT", pod: "HAM", quality: "Warm", score: 66, nextNudge: "Tue 20 May", nudgeType: "Call", owner: "Priya Rao", ownerInitials: "PR", ownerColor: "bg-violet-200 text-violet-900", estRevenue: "$35K" },
];

const QUALITY_CONFIG: Record<ProspectQuality, { cls: string; icon: React.ReactNode }> = {
  Hot:       { cls: "bg-red-50 text-red-700 ring-1 ring-red-200",       icon: <Flame className="size-3" /> },
  Warm:      { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200", icon: <Star className="size-3" /> },
  Cold:      { cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",    icon: <Snowflake className="size-3" /> },
  Potential: { cls: "bg-violet-50 text-violet-700 ring-1 ring-violet-200", icon: <TrendingUp className="size-3" /> },
};

const NUDGE_COLOR: Record<string, string> = {
  Call: "bg-blue-50 text-blue-700 ring-1 ring-blue-100", Email: "bg-neutral-100 text-neutral-600",
  WhatsApp: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100", Meeting: "bg-violet-50 text-violet-700 ring-1 ring-violet-100",
};
const NUDGE_ICON: Record<string, React.ReactNode> = {
  Call: <Phone className="size-2.5" />, Email: <Mail className="size-2.5" />,
  WhatsApp: <MessageSquare className="size-2.5" />, Meeting: <CalendarClock className="size-2.5" />,
};
const SOURCE_COLOR: Record<Source, string> = {
  Referral: "bg-emerald-50 text-emerald-700", Website: "bg-blue-50 text-blue-700",
  "Cold Call": "bg-neutral-100 text-neutral-600", "Trade Show": "bg-amber-50 text-amber-700",
  LinkedIn: "bg-sky-50 text-sky-700", "Walk-in": "bg-violet-50 text-violet-700",
};
const QUALITY_TABS = [
  { label: "All", count: 23, active: true }, { label: "Hot", count: 9 }, { label: "Warm", count: 8 },
  { label: "Cold", count: 2 }, { label: "Potential", count: 4 },
];
const MENU_GROUPS = [
  [{ icon: ExternalLink, label: "View Prospect" }, { icon: Pencil, label: "Edit Prospect" }, { icon: Copy, label: "Duplicate" }],
  [{ icon: Zap, label: "Schedule Nudge" }, { icon: CalendarClock, label: "Schedule Follow-Up" }, { icon: Phone, label: "Log a Call" }, { icon: Mail, label: "Send Email" }, { icon: MessageSquare, label: "Send WhatsApp" }],
  [{ icon: FileOutput, label: "Create Quote" }, { icon: UserCheck, label: "Convert to Customer" }, { icon: RefreshCw, label: "Change Owner" }, { icon: Star, label: "Change Quality" }],
  [{ icon: TrendingDown, label: "Mark as Lost", danger: true }, { icon: Trash2, label: "Delete Prospect", danger: true }],
];

function ScoreDot({ score }: { score: number }) {
  const color = score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-amber-400" : "bg-neutral-300";
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex-1 h-1.5 rounded-full bg-neutral-100 overflow-hidden w-14">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-semibold tabular-nums ${score >= 80 ? "text-emerald-700" : score >= 60 ? "text-amber-600" : "text-neutral-500"}`}>{score}</span>
    </div>
  );
}

export default function ProspectsList() {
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
            <span className="text-sm text-neutral-400">Search prospects…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> Add Prospect</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Prospects</h1>
            <p className="text-sm text-neutral-500 mt-0.5">23 prospects · Nurture pipeline · Est. revenue <span className="font-semibold text-neutral-800">$127K</span></p>
          </div>

          <div className="flex gap-1 border-b border-neutral-200 mb-4">
            {QUALITY_TABS.map((tab) => (
              <button key={tab.label} className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition ${tab.active ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {tab.label}<span className={`ml-1.5 ${tab.active ? "text-neutral-900" : "text-neutral-400"}`}>{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Filter className="size-3.5" /> Filters</button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Mode: All <span className="ml-1 text-neutral-400">▾</span></button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Owner: All <span className="ml-1 text-neutral-400">▾</span></button>
            <div className="ml-auto"><button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">↓ Export</button></div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="w-10 px-4 py-2.5"><input type="checkbox" className="rounded border-neutral-300" /></th>
                  <th className="text-left font-medium px-2 py-2.5">Company / Contact</th>
                  <th className="text-left font-medium px-2 py-2.5">Source</th>
                  <th className="text-left font-medium px-2 py-2.5">Interest</th>
                  <th className="text-left font-medium px-2 py-2.5">Trade Lane</th>
                  <th className="text-left font-medium px-2 py-2.5">Quality</th>
                  <th className="text-left font-medium px-2 py-2.5 whitespace-nowrap">Score</th>
                  <th className="text-left font-medium px-2 py-2.5 whitespace-nowrap">Next Nudge</th>
                  <th className="text-left font-medium px-2 py-2.5">Owner</th>
                  <th className="text-right font-medium px-2 py-2.5">Est. Rev.</th>
                  <th className="px-4 py-2.5 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {PROSPECTS.map((p) => {
                  const qc = QUALITY_CONFIG[p.quality];
                  return (
                    <tr key={p.id} onClick={() => navigate(`/prospects/${p.id}`)} className="hover:bg-neutral-50/70 cursor-pointer group">
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="rounded border-neutral-300" /></td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{p.initials}</div>
                          <div><div className="text-sm font-medium text-neutral-900">{p.company}</div><div className="text-[11px] text-neutral-400 mt-0.5">{p.contact}</div></div>
                        </div>
                      </td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium ${SOURCE_COLOR[p.source]}`}>{p.source}</span></td>
                      <td className="px-2 py-3">
                        <div className="flex flex-col gap-1">
                          <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold w-fit ${p.type === "Export" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" : "bg-blue-50 text-blue-700 ring-1 ring-blue-100"}`}>
                            {p.type === "Export" ? <ArrowUpFromLine className="size-2.5" /> : <ArrowDownToLine className="size-2.5" />}{p.type}
                          </span>
                          <span className={`inline-flex items-center gap-1 text-[11px] ${p.mode === "Sea" ? "text-blue-600" : "text-sky-600"}`}>
                            {p.mode === "Sea" ? <Ship className="size-3" /> : <Plane className="size-3" />}{p.mode}
                          </span>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1 font-mono text-xs font-semibold text-neutral-800">
                          <span>{p.pol}</span><span className="text-neutral-300 font-sans">→</span><span>{p.pod}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${qc.cls}`}>{qc.icon} {p.quality}</span></td>
                      <td className="px-2 py-3 min-w-[100px]"><ScoreDot score={p.score} /></td>
                      <td className="px-2 py-3">
                        {p.nextNudge === "—" ? <span className="text-neutral-400 text-xs">—</span> : (
                          <div className="flex flex-col gap-1">
                            <span className={`text-xs font-medium ${p.nudgeOverdue ? "text-red-600 font-semibold" : "text-neutral-700"}`}>{p.nextNudge}</span>
                            <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold w-fit ${NUDGE_COLOR[p.nudgeType]}`}>{NUDGE_ICON[p.nudgeType]} {p.nudgeType}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${p.ownerColor}`}>{p.ownerInitials}</div>
                          <span className="text-xs text-neutral-600 whitespace-nowrap">{p.owner.split(" ")[0]}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3 text-right"><span className="text-xs font-semibold text-neutral-800">{p.estRevenue}</span></td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className={`flex items-center gap-1 transition ${openMenuId === p.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                          <button onClick={() => navigate(`/prospects/${p.id}`)} className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ExternalLink className="size-3.5 text-neutral-500" /></button>
                          <div className="relative" ref={openMenuId === p.id ? menuRef : null}>
                            <button onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === p.id ? null : p.id); }}
                              className={`flex size-7 items-center justify-center rounded-lg border bg-white transition ${openMenuId === p.id ? "border-neutral-400 bg-neutral-100" : "border-neutral-200 hover:bg-neutral-50"}`}>
                              <MoreHorizontal className="size-3.5 text-neutral-500" />
                            </button>
                            {openMenuId === p.id && (
                              <div className="absolute right-0 top-8 z-50 w-52 rounded-xl border border-neutral-200 bg-white shadow-2xl py-1" style={{ boxShadow: "0 8px 32px 0 rgba(0,0,0,0.14)" }}>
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
              <span className="text-xs text-neutral-500">Showing 1–8 of 23</span>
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
