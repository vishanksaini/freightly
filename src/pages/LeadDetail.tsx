import React from "react";
import { useLocation, useParams } from "wouter";
import {
  Search, Bell, ChevronRight, ArrowLeft, Ship, Plane, ArrowUpFromLine,
  Phone, Mail, MessageSquare, CalendarClock, FileText, TrendingUp,
  Pencil, Trash2, MoreHorizontal, Plus, Clock, CheckCircle2, Star,
  Send, AlertCircle, X, RefreshCw, BellRing, ChevronDown,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

const ACTIVITY = [
  { icon: FileText, text: "Quote QT-2024-0047 shared via email", time: "2h ago", color: "bg-blue-100 text-blue-700" },
  { icon: Phone, text: "Call completed with Rajesh Kumar — follow-up set", time: "Yesterday", color: "bg-emerald-100 text-emerald-700" },
  { icon: Pencil, text: "Lead details updated by John Mehta", time: "28 Apr", color: "bg-neutral-100 text-neutral-600" },
  { icon: CalendarClock, text: "Follow-up scheduled: 5 May 3PM (Call)", time: "28 Apr", color: "bg-amber-100 text-amber-700" },
  { icon: TrendingUp, text: "Lead moved to Quoted stage", time: "27 Apr", color: "bg-violet-100 text-violet-700" },
  { icon: Mail, text: "Email sent: Rate enquiry for JNPT → DXB", time: "25 Apr", color: "bg-blue-100 text-blue-700" },
];

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] text-neutral-400 shrink-0">{label}</span>
      <span className="text-right">{children}</span>
    </div>
  );
}

export default function LeadDetail() {
  const [, navigate] = useLocation();
  const params = useParams() as { id: string };
  const [showNudge, setShowNudge] = React.useState(true);
  const [nudgeMinimised, setNudgeMinimised] = React.useState(false);
  const [nudgeDone, setNudgeDone] = React.useState(false);

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />

      {/* Nudge popup */}
      {showNudge && (
        <div className="fixed bottom-5 right-5 z-50 w-80 rounded-2xl shadow-2xl border border-amber-300 bg-white overflow-hidden" style={{ boxShadow: "0 8px 40px 0 rgba(0,0,0,0.18)" }}>
          <div className="flex items-center gap-2 px-4 py-3 bg-amber-400 text-neutral-900">
            <BellRing className="size-4 shrink-0 animate-bounce" />
            <span className="flex-1 text-xs font-bold uppercase tracking-wider">Follow-Up Reminder</span>
            <button onClick={() => setNudgeMinimised(v => !v)} className="p-0.5 rounded hover:bg-amber-300"><ChevronDown className={`size-4 transition-transform ${nudgeMinimised ? "rotate-180" : ""}`} /></button>
            <button onClick={() => setShowNudge(false)} className="p-0.5 rounded hover:bg-amber-300"><X className="size-4" /></button>
          </div>
          {!nudgeMinimised && (
            <div className="px-4 py-4 space-y-3">
              {nudgeDone ? (
                <div className="flex flex-col items-center gap-2 py-3 text-center">
                  <CheckCircle2 className="size-8 text-emerald-500" />
                  <div className="text-sm font-semibold">Follow-up marked as done!</div>
                  <button onClick={() => setShowNudge(false)} className="text-xs text-neutral-400 hover:text-neutral-600 underline">Dismiss</button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-700"><AlertCircle className="size-3" /> Due today</span>
                    <span className="text-[11px] text-neutral-400">5 May · 3:00 PM</span>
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
                    <p className="text-xs text-neutral-800">Follow up on Quote QT-2024-0047. Check if rates for JNPT→DXB were reviewed.</p>
                  </div>
                  <div className="flex gap-2 pt-0.5">
                    <button onClick={() => setNudgeDone(true)} className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-neutral-900 text-xs font-semibold text-white hover:bg-neutral-800"><CheckCircle2 className="size-3.5" /> Mark Done</button>
                    <button onClick={() => setNudgeMinimised(true)} className="inline-flex items-center gap-1 h-9 px-3 rounded-xl border border-neutral-200 bg-white text-xs text-neutral-600 hover:bg-neutral-50"><RefreshCw className="size-3.5" /> Snooze</button>
                  </div>
                  <button onClick={() => setShowNudge(false)} className="w-full text-center text-[11px] text-neutral-400 hover:text-neutral-600">Dismiss reminder</button>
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
            <button onClick={() => navigate("/leads")} className="hover:text-neutral-600">Leads</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">ABC Exports Pvt. Ltd.</span>
          </div>

          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/leads")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-neutral-100 border border-neutral-200 text-sm font-bold text-neutral-600">AE</div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-semibold text-neutral-900">ABC Exports Pvt. Ltd.</h1>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-amber-200"><Star className="size-3" /> Quoted</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">Rajesh Kumar · +91 98200 00001 · rajesh@abcexports.com · Mumbai</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Pencil className="size-3.5" /> Edit</button>
              <button onClick={() => navigate(`/leads/${params.id}/refer-to-quote`)} className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><FileText className="size-3.5" /> Create Quote</button>
              <button className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800"><CalendarClock className="size-3.5" /> Schedule Follow-Up</button>
              <button className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-4 text-neutral-500" /></button>
            </div>
          </div>

          <div className="flex gap-5 items-start">
            <div className="flex-1 min-w-0 space-y-4">
              {/* Quick actions */}
              <div className="flex gap-2">
                {[{ icon: Phone, label: "Call", color: "text-blue-700 bg-blue-50 ring-blue-100" }, { icon: Mail, label: "Email", color: "text-neutral-700 bg-neutral-100 ring-neutral-200" }, { icon: MessageSquare, label: "WhatsApp", color: "text-emerald-700 bg-emerald-50 ring-emerald-100" }, { icon: CalendarClock, label: "Set Meeting", color: "text-violet-700 bg-violet-50 ring-violet-100" }].map((a) => (
                  <button key={a.label} onClick={a.label === "Set Meeting" ? () => navigate("/follow-ups/set-meeting") : undefined}
                    className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold ring-1 ${a.color} hover:opacity-80 transition`}>
                    <a.icon className="size-3.5" />{a.label}
                  </button>
                ))}
              </div>

              {/* Shipment details */}
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-900">Shipment Interest</span>
                  <button className="text-xs text-neutral-400 hover:text-neutral-700"><Pencil className="size-3.5" /></button>
                </div>
                <div className="px-5 py-4 grid grid-cols-2 gap-4">
                  {[["Type", <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><ArrowUpFromLine className="size-2.5" /> Export</span>], ["Mode", <span className="inline-flex items-center gap-1 text-xs text-blue-600"><Ship className="size-3.5" /> Sea (FCL)</span>], ["POL", <span className="font-mono text-xs font-semibold">JNPT, Mumbai</span>], ["POD", <span className="font-mono text-xs font-semibold">DXB, Dubai</span>], ["Commodity", <span className="text-xs text-neutral-700">Textiles</span>], ["Weight (Est.)", <span className="text-xs text-neutral-700">~12,400 kg</span>], ["Containers", <span className="text-xs text-neutral-700">2 × 20' GP</span>], ["Incoterms", <span className="text-xs text-neutral-700">FOB Mumbai</span>]].map(([label, value]) => (
                    <div key={label as string} className="flex items-center justify-between gap-2 border-b border-neutral-50 pb-2">
                      <span className="text-[11px] text-neutral-400">{label as string}</span>
                      <span>{value as React.ReactNode}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quotes linked */}
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-900">Linked Quotes</span>
                  <button onClick={() => navigate(`/leads/${params.id}/refer-to-quote`)} className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-800"><Plus className="size-3.5" /> New Quote</button>
                </div>
                <table className="w-full text-sm">
                  <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200"><tr>
                    <th className="text-left font-medium px-5 py-2">Quote #</th>
                    <th className="text-left font-medium px-3 py-2">Amount</th>
                    <th className="text-left font-medium px-3 py-2">Status</th>
                    <th className="text-left font-medium px-3 py-2">Valid Till</th>
                    <th className="px-5 py-2" />
                  </tr></thead>
                  <tbody className="divide-y divide-neutral-100">
                    {[{ ref: "QT-2024-0047", amount: "USD 2,600", status: "Sent", validTill: "12 May 2025" }].map((q) => (
                      <tr key={q.ref} onClick={() => navigate("/quotes/1")} className="hover:bg-neutral-50 cursor-pointer">
                        <td className="px-5 py-3 font-mono text-xs font-semibold text-neutral-800">{q.ref}</td>
                        <td className="px-3 py-3 text-xs font-semibold text-neutral-900">{q.amount}</td>
                        <td className="px-3 py-3"><span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 ring-1 ring-blue-100"><Send className="size-2.5" /> {q.status}</span></td>
                        <td className="px-3 py-3 text-xs text-neutral-500">{q.validTill}</td>
                        <td className="px-5 py-3 text-xs text-neutral-400">→</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Activity */}
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-900">Activity</span>
                  <button className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-800"><Plus className="size-3.5" /> Log Activity</button>
                </div>
                <div className="px-5 py-4 space-y-3">
                  {ACTIVITY.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className={`w-6 h-6 rounded-md ${item.color} flex items-center justify-center shrink-0`}><item.icon className="size-3" /></div>
                      <div className="flex-1">
                        <p className="text-xs text-neutral-700">{item.text}</p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-60 shrink-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Contact</div>
                <div className="px-4 py-4 space-y-2.5">
                  <InfoRow label="Name"><span className="text-xs font-medium text-neutral-900">Rajesh Kumar</span></InfoRow>
                  <InfoRow label="Phone"><span className="text-xs text-blue-600">+91 98200 00001</span></InfoRow>
                  <InfoRow label="Email"><span className="text-xs text-blue-600 truncate">rajesh@abc.in</span></InfoRow>
                  <InfoRow label="City"><span className="text-xs text-neutral-700">Mumbai</span></InfoRow>
                  <InfoRow label="Source"><span className="text-xs text-neutral-700">Referral</span></InfoRow>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">In-Charge</div>
                <div className="px-4 py-3 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-semibold text-amber-800">JM</div>
                  <div><div className="text-xs font-medium text-neutral-900">John Mehta</div><div className="text-[11px] text-neutral-500">Sales · Mumbai</div></div>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-100 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Next Follow-Up</div>
                <div className="px-4 py-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-amber-100"><CalendarClock className="size-3.5 text-amber-700" /></div>
                    <div><div className="text-xs font-semibold text-neutral-900">5 May 2025 · 3:00 PM</div><div className="text-[11px] text-neutral-500">Call with Rajesh Kumar</div></div>
                  </div>
                  <button className="w-full h-7 rounded-lg text-xs text-neutral-500 border border-neutral-200 hover:bg-neutral-50">Reschedule</button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
