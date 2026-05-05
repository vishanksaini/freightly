import { useLocation } from "wouter";
import { Bell, BarChart2, TrendingUp, Package2, FileText, Users, DollarSign, ArrowUpRight, Download, Calendar } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const MONTHLY = [
  { month: "Nov", leads: 38, quotes: 22, bookings: 8,  revenue: 82 },
  { month: "Dec", leads: 41, quotes: 28, bookings: 11, revenue: 104 },
  { month: "Jan", leads: 35, quotes: 20, bookings: 9,  revenue: 91 },
  { month: "Feb", leads: 47, quotes: 31, bookings: 14, revenue: 118 },
  { month: "Mar", leads: 53, quotes: 38, bookings: 17, revenue: 134 },
  { month: "Apr", leads: 61, quotes: 44, bookings: 22, revenue: 152 },
  { month: "May", leads: 29, quotes: 21, bookings: 11, revenue: 73 },
];

const TOP_LANES = [
  { pol: "JNPT", pod: "DXB",  mode: "Sea", bookings: 42, revenue: "$84K" },
  { pol: "BOM",  pod: "LHR",  mode: "Air", bookings: 31, revenue: "$71K" },
  { pol: "DEL",  pod: "FRA",  mode: "Air", bookings: 28, revenue: "$62K" },
  { pol: "MAA",  pod: "SIN",  mode: "Sea", bookings: 24, revenue: "$48K" },
  { pol: "JNPT", pod: "NYC",  mode: "Sea", bookings: 19, revenue: "$41K" },
];

const TEAM = [
  { name: "John Mehta",  initials: "JM", color: "bg-amber-100 text-amber-800",   leads: 62, quotes: 41, closed: 18, revenue: "$148K" },
  { name: "Priya Rao",   initials: "PR", color: "bg-violet-100 text-violet-800", leads: 48, quotes: 35, closed: 14, revenue: "$112K" },
  { name: "Anita Singh", initials: "AS", color: "bg-emerald-100 text-emerald-800", leads: 32, quotes: 22, closed: 9, revenue: "$78K" },
];

const KPI = [
  { label: "Total Leads",    value: "142",    change: "+18%", icon: Users,     color: "bg-blue-50 text-blue-600"     },
  { label: "Quotes Sent",    value: "58",     change: "+12%", icon: FileText,  color: "bg-violet-50 text-violet-600"  },
  { label: "Bookings",       value: "74",     change: "+22%", icon: Package2,  color: "bg-emerald-50 text-emerald-600" },
  { label: "Revenue",        value: "$654K",  change: "+31%", icon: DollarSign,color: "bg-amber-50 text-amber-600"    },
  { label: "Conversion",     value: "38%",    change: "+4pt", icon: TrendingUp,color: "bg-sky-50 text-sky-600"        },
];

const maxRev = Math.max(...MONTHLY.map(m => m.revenue));

export default function WorkReports() {
  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold text-neutral-900">Work Reports</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Calendar className="size-3.5" /> Apr 2025 – May 2026</button>
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Download className="size-3.5" /> Export</button>
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-neutral-900">Performance Overview</h2>
            <p className="text-sm text-neutral-500 mt-0.5">Last 7 months · All team members</p>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            {KPI.map((k) => (
              <div key={k.label} className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-neutral-500">{k.label}</p>
                  <div className={`w-8 h-8 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="size-4" /></div>
                </div>
                <p className="text-2xl font-bold text-neutral-900">{k.value}</p>
                <p className="text-xs text-emerald-600 mt-0.5 flex items-center gap-0.5"><ArrowUpRight className="size-3" />{k.change} vs prev period</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            {/* Revenue bar chart */}
            <div className="col-span-2 bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-neutral-900">Monthly Revenue (USD K)</h3>
                <div className="flex gap-2 text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1"><span className="w-3 h-1.5 rounded-full bg-neutral-900 inline-block" /> Revenue</span>
                </div>
              </div>
              <div className="flex items-end gap-2 h-40">
                {MONTHLY.map((m) => {
                  const h = Math.round((m.revenue / maxRev) * 100);
                  return (
                    <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[10px] text-neutral-400 font-semibold">${m.revenue}K</span>
                      <div className="w-full bg-neutral-900 rounded-t-md transition-all" style={{ height: `${h}%` }} />
                      <span className="text-[10px] text-neutral-400">{m.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top lanes */}
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-neutral-900 mb-3">Top Trade Lanes</h3>
              <div className="space-y-2.5">
                {TOP_LANES.map((lane, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-neutral-400 w-4">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-1 font-mono text-xs font-semibold text-neutral-800">
                        <span>{lane.pol}</span><span className="text-neutral-300 font-sans">→</span><span>{lane.pod}</span>
                        <span className="ml-1 text-[10px] font-sans text-neutral-400">({lane.mode})</span>
                      </div>
                      <div className="h-1 bg-neutral-100 rounded-full mt-1 overflow-hidden"><div className="h-full bg-neutral-700 rounded-full" style={{ width: `${Math.round((lane.bookings / 42) * 100)}%` }} /></div>
                    </div>
                    <span className="text-xs font-semibold text-neutral-900 w-12 text-right">{lane.revenue}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team performance */}
          <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Team Performance</span></div>
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="text-left font-medium px-5 py-2.5">Sales Rep</th>
                  <th className="text-right font-medium px-3 py-2.5">Leads</th>
                  <th className="text-right font-medium px-3 py-2.5">Quotes</th>
                  <th className="text-right font-medium px-3 py-2.5">Closed</th>
                  <th className="text-right font-medium px-5 py-2.5">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {TEAM.map((rep) => (
                  <tr key={rep.name} className="hover:bg-neutral-50/70">
                    <td className="px-5 py-3 flex items-center gap-2.5">
                      <div className={`flex size-8 items-center justify-center rounded-full text-xs font-semibold ${rep.color}`}>{rep.initials}</div>
                      <span className="text-sm font-medium text-neutral-900">{rep.name}</span>
                    </td>
                    <td className="px-3 py-3 text-right text-xs font-semibold text-neutral-700">{rep.leads}</td>
                    <td className="px-3 py-3 text-right text-xs font-semibold text-neutral-700">{rep.quotes}</td>
                    <td className="px-3 py-3 text-right text-xs font-semibold text-emerald-700">{rep.closed}</td>
                    <td className="px-5 py-3 text-right text-sm font-bold text-neutral-900">{rep.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
