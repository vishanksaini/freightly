import { useLocation } from "wouter";
import { Ship, Plane, ArrowUpFromLine, ArrowDownToLine, TrendingUp, Bell, Plus, AlertTriangle, CheckCircle2, Clock, Package2, FileText, Users, DollarSign, Activity } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const KPI_CARDS = [
  { label: "Active Leads",     value: "142", change: "+18 this week",  changePositive: true,  icon: Users,    color: "text-blue-600",    bg: "bg-blue-50"    },
  { label: "Open Quotes",      value: "58",  change: "$94.2K pipeline", changePositive: true, icon: FileText, color: "text-violet-600",  bg: "bg-violet-50"  },
  { label: "Bookings (May)",   value: "24",  change: "+4 vs last month", changePositive: true, icon: Package2, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Revenue (Apr)",    value: "$128K", change: "+12% vs Mar",  changePositive: true,  icon: DollarSign, color: "text-amber-600", bg: "bg-amber-50"   },
  { label: "Overdue Follow-Ups", value: "4", change: "Needs action",    changePositive: false, icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50"  },
];

const RECENT_LEADS = [
  { initials: "SS", company: "Sunrise Steel",   status: "Quoted",    mode: "Sea", pol: "JNPT", pod: "DXB", id: "L-001" },
  { initials: "GF", company: "Gulf Fabrics",    status: "Inquiry",   mode: "Air", pol: "DXB",  pod: "BOM", id: "L-002" },
  { initials: "HX", company: "Horizon Exports", status: "Negotiation",mode: "Air", pol: "DEL", pod: "FRA", id: "L-004" },
  { initials: "NA", company: "Nordic Agro",     status: "Follow-Up Overdue", mode: "Sea", pol: "MAA", pod: "OSL", id: "L-003" },
];

const RECENT_QUOTES = [
  { ref: "Q-2041", company: "Sunrise Steel",  amount: "$1,200", status: "Sent",     id: "1" },
  { ref: "Q-2040", company: "Gulf Fabrics",   amount: "$3,400", status: "Accepted", id: "2" },
  { ref: "Q-2038", company: "Horizon Exports",amount: "$980",   status: "Expired",  id: "4" },
];

const PIPELINE = [
  { stage: "Inquiry",     count: 42, value: "$84K",  color: "bg-slate-400"   },
  { stage: "Quoted",      count: 28, value: "$56K",  color: "bg-amber-400"   },
  { stage: "Negotiation", count: 14, value: "$42K",  color: "bg-violet-500"  },
  { stage: "Booked",      count: 9,  value: "$63K",  color: "bg-emerald-500" },
];

const STATUS_COLORS: Record<string, string> = {
  "Quoted":            "bg-amber-50 text-amber-700",
  "Inquiry":           "bg-slate-100 text-slate-600",
  "Negotiation":       "bg-violet-50 text-violet-700",
  "Follow-Up Overdue": "bg-red-50 text-red-700",
  "Sent":              "bg-blue-50 text-blue-700",
  "Accepted":          "bg-emerald-50 text-emerald-700",
  "Expired":           "bg-amber-50 text-amber-600",
};

const ACTIVITY = [
  { icon: FileText,    text: "Quote Q-2041 sent to Sunrise Steel",     time: "2h ago",  color: "bg-blue-100 text-blue-700"    },
  { icon: CheckCircle2,text: "Quote Q-2040 accepted by Gulf Fabrics",  time: "4h ago",  color: "bg-emerald-100 text-emerald-700" },
  { icon: Users,       text: "New lead: Quickship LLC",                time: "5h ago",  color: "bg-neutral-100 text-neutral-600" },
  { icon: AlertTriangle,text:"Follow-up overdue for Orion Global",     time: "1d ago",  color: "bg-red-100 text-red-700"     },
  { icon: Package2,    text: "Booking BK-2041 confirmed",              time: "1d ago",  color: "bg-violet-100 text-violet-700"  },
  { icon: Activity,    text: "Prospect Apex Polymers score updated 66", time: "2d ago", color: "bg-amber-100 text-amber-700"  },
];

export default function Dashboard() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div>
            <h1 className="text-base font-semibold text-neutral-900">Good morning, John</h1>
            <p className="text-xs text-neutral-500">Monday, 4 May 2026 · Mumbai</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button onClick={() => navigate("/leads/new")} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> New Lead</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="grid grid-cols-5 gap-4 mb-6">
            {KPI_CARDS.map((card) => (
              <div key={card.label} className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium text-neutral-500">{card.label}</p>
                  <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`}><card.icon className={`size-4 ${card.color}`} /></div>
                </div>
                <p className="text-2xl font-bold text-neutral-900">{card.value}</p>
                <p className={`text-xs mt-1 ${card.changePositive ? "text-emerald-600" : "text-red-600"}`}>{card.change}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="col-span-2 bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-neutral-900">Sales Pipeline</h2>
                <button onClick={() => navigate("/leads")} className="text-xs text-neutral-500 hover:text-neutral-900">View all leads →</button>
              </div>
              <div className="space-y-3">
                {PIPELINE.map((stage) => {
                  const maxCount = 42;
                  const width = Math.round((stage.count / maxCount) * 100);
                  return (
                    <div key={stage.stage} className="flex items-center gap-3">
                      <span className="text-xs text-neutral-600 w-24 shrink-0">{stage.stage}</span>
                      <div className="flex-1 h-5 bg-neutral-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${stage.color} transition-all`} style={{ width: `${width}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-neutral-700 w-6 text-right">{stage.count}</span>
                      <span className="text-xs text-neutral-400 w-12 text-right">{stage.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-neutral-900">Overdue Actions</h2>
                <span className="text-[10px] font-semibold bg-red-500 text-white rounded-full px-2 py-0.5">4</span>
              </div>
              <div className="space-y-2">
                {[
                  { company: "Orion Global",   action: "Follow-up overdue 2d",  id: "L-003" },
                  { company: "Sunrise Steel",   action: "Quote expiring today",   id: "L-001" },
                  { company: "Gulf Fabrics",    action: "Call scheduled — missed", id: "P-002" },
                  { company: "Metro Impex",     action: "Quote Q-2037 pending",   id: "5" },
                ].map((item) => (
                  <button key={item.company} onClick={() => navigate(`/leads/${item.id}`)}
                    className="w-full flex items-start gap-2.5 p-2.5 rounded-lg bg-red-50 border border-red-100 hover:bg-red-100 transition text-left">
                    <AlertTriangle className="size-3.5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-neutral-900">{item.company}</p>
                      <p className="text-[11px] text-red-600">{item.action}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-neutral-900">Recent Leads</h2>
                <button onClick={() => navigate("/leads")} className="text-xs text-neutral-500 hover:text-neutral-900">View all →</button>
              </div>
              <div className="space-y-2">
                {RECENT_LEADS.map((lead) => (
                  <button key={lead.id} onClick={() => navigate(`/leads/${lead.id}`)}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-neutral-50 transition text-left">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{lead.initials}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-neutral-900 truncate">{lead.company}</p>
                      <p className="text-[11px] text-neutral-400 font-mono">{lead.pol} → {lead.pod}</p>
                    </div>
                    <span className={`text-[10px] font-medium rounded-md px-1.5 py-0.5 ${STATUS_COLORS[lead.status] || "bg-neutral-100 text-neutral-600"}`}>{lead.status}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-neutral-900">Recent Quotes</h2>
                <button onClick={() => navigate("/quotes")} className="text-xs text-neutral-500 hover:text-neutral-900">View all →</button>
              </div>
              <div className="space-y-2">
                {RECENT_QUOTES.map((q) => (
                  <button key={q.id} onClick={() => navigate(`/quotes/${q.id}`)}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-neutral-50 transition text-left">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 border border-neutral-200"><FileText className="size-4 text-neutral-500" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-neutral-900 truncate">{q.company}</p>
                      <p className="text-[11px] text-neutral-400 font-mono">{q.ref} · {q.amount}</p>
                    </div>
                    <span className={`text-[10px] font-medium rounded-md px-1.5 py-0.5 ${STATUS_COLORS[q.status] || "bg-neutral-100 text-neutral-600"}`}>{q.status}</span>
                  </button>
                ))}
                <button onClick={() => navigate("/quotes/new")} className="w-full mt-1 text-center text-xs text-neutral-500 hover:text-neutral-900 py-2 rounded-lg hover:bg-neutral-50 transition">+ New Quote</button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-neutral-900">Activity Feed</h2>
                <Clock className="size-4 text-neutral-400" />
              </div>
              <div className="space-y-3">
                {ACTIVITY.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className={`w-6 h-6 rounded-md ${item.color} flex items-center justify-center shrink-0`}><item.icon className="size-3" /></div>
                    <div>
                      <p className="text-xs text-neutral-700 leading-snug">{item.text}</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
