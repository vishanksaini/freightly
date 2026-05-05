import React from "react";
import { useLocation, useParams } from "wouter";
import {
  Search, Bell, ChevronRight, ArrowLeft, Star, Pencil, CalendarClock,
  FileText, MoreHorizontal, Phone, Mail, MessageSquare, Users,
  CheckCircle2, Clock, AlertCircle, RefreshCw, X, BellRing, ChevronDown,
  TrendingUp, Plus, Ship, ArrowUpFromLine,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type NudgeType = "Call" | "Email" | "WhatsApp" | "Meeting";
type NudgeStatus = "Done" | "Pending" | "Missed" | "Rescheduled";
const NUDGE_CHANNEL_ICON: Record<NudgeType, React.ReactNode> = {
  Call: <Phone className="size-2.5" />, Email: <Mail className="size-2.5" />,
  WhatsApp: <MessageSquare className="size-2.5" />, Meeting: <Users className="size-2.5" />,
};
const NUDGE_CHANNEL_COLOR: Record<NudgeType, string> = {
  Call: "bg-blue-50 text-blue-700 ring-1 ring-blue-100", Email: "bg-neutral-100 text-neutral-600",
  WhatsApp: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100", Meeting: "bg-violet-50 text-violet-700 ring-1 ring-violet-100",
};
type NudgeEntry = { date: string; type: NudgeType; status: NudgeStatus; note: string; outcome: string; by: string };
const NUDGE_HISTORY: NudgeEntry[] = [
  { date: "28 Apr 2025", type: "Call", status: "Done", note: "Discuss updated sea freight rates for JNPT→DXB lane", outcome: "Client interested. Requested quotation by 5 May. Follow-up set.", by: "John Mehta" },
  { date: "21 Apr 2025", type: "WhatsApp", status: "Done", note: "Check if previous quote was reviewed", outcome: "Responded — still evaluating. Asked for references.", by: "John Mehta" },
  { date: "14 Apr 2025", type: "Email", status: "Missed", note: "Send Ramadan revised schedule update", outcome: "No response. Rescheduled to 21 Apr.", by: "Priya Rao" },
  { date: "5 Apr 2025", type: "Meeting", status: "Done", note: "Initial discovery call — understand volume & lanes", outcome: "20' FCL, monthly, JNPT→DXB + JNPT→SIN. Warm prospect.", by: "John Mehta" },
];
const ACTIVITY = [
  { time: "2h ago", text: "Quote QT-2024-0047 shared via email", icon: FileText, color: "bg-blue-100 text-blue-700" },
  { time: "Yesterday", text: "Nudge completed — call with Rajesh Kumar", icon: Phone, color: "bg-emerald-100 text-emerald-700" },
  { time: "29 Apr", text: "Prospect score updated: 72 → 81", icon: TrendingUp, color: "bg-amber-100 text-amber-700" },
  { time: "28 Apr", text: "Follow-up note added by John Mehta", icon: Pencil, color: "bg-neutral-100 text-neutral-600" },
  { time: "21 Apr", text: "WhatsApp nudge completed", icon: MessageSquare, color: "bg-emerald-100 text-emerald-700" },
];

const STATUS_COLOR: Record<NudgeStatus, { cls: string; icon: React.ReactNode }> = {
  Done: { cls: "text-emerald-600", icon: <CheckCircle2 className="size-3.5" /> },
  Pending: { cls: "text-amber-600", icon: <Clock className="size-3.5" /> },
  Missed: { cls: "text-red-600", icon: <AlertCircle className="size-3.5" /> },
  Rescheduled: { cls: "text-neutral-500", icon: <RefreshCw className="size-3.5" /> },
};

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] text-neutral-400 shrink-0">{label}</span>
      <span className="text-right">{children}</span>
    </div>
  );
}

export default function ProspectDetail() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = React.useState<"overview" | "activity" | "notes">("overview");
  const [showPopup, setShowPopup] = React.useState(true);
  const [popupMin, setPopupMin] = React.useState(false);
  const [nudgeDone, setNudgeDone] = React.useState(false);

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />

      {showPopup && (
        <div className="fixed bottom-5 right-5 z-50 w-80 rounded-2xl shadow-2xl border border-amber-300 bg-white overflow-hidden" style={{ boxShadow: "0 8px 40px 0 rgba(0,0,0,0.18)" }}>
          <div className="flex items-center gap-2 px-4 py-3 bg-amber-400 text-neutral-900">
            <BellRing className="size-4 shrink-0 animate-bounce" />
            <span className="flex-1 text-xs font-bold uppercase tracking-wider">Nudge Reminder</span>
            <button onClick={() => setPopupMin(v => !v)} className="p-0.5 rounded hover:bg-amber-300"><ChevronDown className={`size-4 transition-transform ${popupMin ? "rotate-180" : ""}`} /></button>
            <button onClick={() => setShowPopup(false)} className="p-0.5 rounded hover:bg-amber-300"><X className="size-4" /></button>
          </div>
          {!popupMin && (
            <div className="px-4 py-4 space-y-3">
              {nudgeDone ? (
                <div className="flex flex-col items-center gap-2 py-3 text-center">
                  <CheckCircle2 className="size-8 text-emerald-500" />
                  <div className="text-sm font-semibold">Nudge marked as done!</div>
                  <button onClick={() => setShowPopup(false)} className="text-xs text-neutral-400 hover:text-neutral-600 underline">Dismiss</button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-700"><AlertCircle className="size-3" /> Overdue by 3h</span>
                    <span className="text-[11px] text-neutral-400">Today · 3:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 border border-neutral-200 text-xs font-bold text-neutral-600">AE</div>
                    <div>
                      <div className="text-sm font-semibold">ABC Exports Pvt. Ltd.</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 ring-1 ring-blue-100"><Phone className="size-2.5" /> Call</span>
                        <span className="text-[11px] text-neutral-500">Rajesh Kumar</span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-amber-600 mb-1">What to discuss</div>
                    <p className="text-xs text-neutral-800">Follow up on Quote QT-2024-0047. Ask if Rajesh reviewed rates for JNPT→DXB and whether to proceed with booking.</p>
                  </div>
                  <div className="flex gap-2 pt-0.5">
                    <button onClick={() => setNudgeDone(true)} className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-neutral-900 text-xs font-semibold text-white hover:bg-neutral-800"><CheckCircle2 className="size-3.5" /> Mark Done</button>
                    <button onClick={() => setPopupMin(true)} className="inline-flex items-center gap-1 h-9 px-3 rounded-xl border border-neutral-200 bg-white text-xs text-neutral-600 hover:bg-neutral-50"><RefreshCw className="size-3.5" /> Snooze</button>
                  </div>
                  <button onClick={() => setShowPopup(false)} className="w-full text-center text-[11px] text-neutral-400 hover:text-neutral-600">Dismiss reminder</button>
                </>
              )}
            </div>
          )}
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search leads, quotes, customers…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <button onClick={() => navigate("/prospects")} className="hover:text-neutral-600">Prospects</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">ABC Exports Pvt. Ltd.</span>
          </div>

          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/prospects")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-neutral-100 border border-neutral-200 text-sm font-bold text-neutral-600">AE</div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-semibold text-neutral-900">ABC Exports Pvt. Ltd.</h1>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-violet-50 text-violet-700 ring-1 ring-violet-200"><Star className="size-3" /> Warm Prospect</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">Rajesh Kumar · +91 98200 00001 · rajesh@abcexports.com · Mumbai</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Pencil className="size-3.5" /> Edit</button>
              <button onClick={() => navigate("/quotes/new")} className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><FileText className="size-3.5" /> Create Quote</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800"><CalendarClock className="size-3.5" /> Schedule Nudge</button>
              <button className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-4 text-neutral-500" /></button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-neutral-200 mb-5">
            {(["overview", "activity", "notes"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-xs font-semibold capitalize border-b-2 -mb-px transition ${activeTab === tab ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {tab}
              </button>
            ))}
          </div>

          <div className="flex gap-5 items-start">
            <div className="flex-1 min-w-0 space-y-4">
              {activeTab === "overview" && (
                <>
                  <div className="flex gap-2">
                    {[{ icon: Phone, label: "Call", cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-100" }, { icon: Mail, label: "Email", cls: "bg-neutral-100 text-neutral-600" }, { icon: MessageSquare, label: "WhatsApp", cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" }, { icon: Users, label: "Set Meeting", cls: "bg-violet-50 text-violet-700 ring-1 ring-violet-100" }].map((a) => (
                      <button key={a.label} onClick={a.label === "Set Meeting" ? () => navigate("/follow-ups/set-meeting") : undefined}
                        className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold ${a.cls} hover:opacity-80 transition`}>
                        <a.icon className="size-3.5" />{a.label}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-neutral-900 mb-3">Shipment Interest</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[["Type", <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><ArrowUpFromLine className="size-2.5" /> Export</span>], ["Mode", <span className="flex items-center gap-1 text-xs text-blue-600"><Ship className="size-3" /> Sea (FCL)</span>], ["POL", <span className="font-mono text-xs font-semibold">JNPT, Mumbai</span>], ["POD", <span className="font-mono text-xs font-semibold">DXB, Dubai</span>], ["Commodity", <span className="text-xs">Textiles</span>], ["Volume", <span className="text-xs">~2 × 20' GP / month</span>]].map(([l, v]) => (
                        <div key={l as string} className="border-b border-neutral-50 pb-2"><InfoRow label={l as string}>{v as React.ReactNode}</InfoRow></div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                      <span className="text-sm font-semibold text-neutral-900">Nudge History</span>
                      <button className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-800"><Plus className="size-3.5" /> Log Nudge</button>
                    </div>
                    <div className="divide-y divide-neutral-100">
                      {NUDGE_HISTORY.map((n, i) => {
                        const sc = STATUS_COLOR[n.status];
                        return (
                          <div key={i} className="px-5 py-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] font-semibold text-neutral-700">{n.date}</span>
                                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${NUDGE_CHANNEL_COLOR[n.type]}`}>{NUDGE_CHANNEL_ICON[n.type]} {n.type}</span>
                                <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${sc.cls}`}>{sc.icon} {n.status}</span>
                              </div>
                              <span className="text-[10px] text-neutral-400">by {n.by}</span>
                            </div>
                            <div className="text-xs text-neutral-700 mb-1">{n.note}</div>
                            <div className="text-[11px] text-neutral-500 bg-neutral-50 rounded-lg px-3 py-2">{n.outcome}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
              {activeTab === "activity" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5 space-y-3">
                  {ACTIVITY.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className={`w-6 h-6 rounded-md ${item.color} flex items-center justify-center shrink-0`}><item.icon className="size-3" /></div>
                      <div><p className="text-xs text-neutral-700">{item.text}</p><p className="text-[10px] text-neutral-400 mt-0.5">{item.time}</p></div>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === "notes" && (
                <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-5">
                  <textarea className="w-full h-40 text-sm text-neutral-700 resize-none outline-none" placeholder="Add notes about this prospect…" defaultValue="Rajesh is interested in a monthly sea freight contract for textiles (JNPT → DXB). Needs competitive rates and reliable ETD. Has volume of about 2x 20' GP per month. Currently comparing with 2 other forwarders." />
                </div>
              )}
            </div>

            <div className="w-60 shrink-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Contact</div>
                <div className="px-4 py-4 space-y-2.5">
                  <InfoRow label="Name"><span className="text-xs font-medium">Rajesh Kumar</span></InfoRow>
                  <InfoRow label="Phone"><span className="text-xs text-blue-600">+91 98200 00001</span></InfoRow>
                  <InfoRow label="Email"><span className="text-xs text-blue-600 truncate">rajesh@abc.in</span></InfoRow>
                  <InfoRow label="City"><span className="text-xs">Mumbai</span></InfoRow>
                  <InfoRow label="Source"><span className="text-xs">Referral</span></InfoRow>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Prospect Score</div>
                <div className="px-4 py-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 h-2 rounded-full bg-neutral-100 overflow-hidden"><div className="h-full rounded-full bg-amber-400" style={{ width: "81%" }} /></div>
                    <span className="text-sm font-bold text-amber-600">81</span>
                  </div>
                  <p className="text-[10px] text-neutral-400">Updated 29 Apr · Warm</p>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Owner</div>
                <div className="px-4 py-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-semibold text-amber-800">JM</div>
                  <div><div className="text-xs font-medium text-neutral-900">John Mehta</div><div className="text-[11px] text-neutral-500">Sales · Mumbai</div></div>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Est. Revenue</div>
                <div className="px-4 py-3">
                  <div className="text-xl font-bold text-neutral-900">$48K</div>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Estimated annual contract value</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
