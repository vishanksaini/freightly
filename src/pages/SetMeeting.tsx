import { useLocation } from "wouter";
import { Search, Bell, ChevronRight, ArrowLeft, Phone, Mail, MessageSquare, Users, CalendarClock, Clock } from "lucide-react";
import Sidebar from "@/components/Sidebar";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-neutral-700">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>
      {children}
    </div>
  );
}
const INPUT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 w-full";
const SELECT = "h-9 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:outline-none w-full appearance-none";

const TYPE_OPTS = [
  { type: "Call",     icon: Phone,          cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-100" },
  { type: "Email",    icon: Mail,           cls: "bg-neutral-100 text-neutral-600 ring-1 ring-neutral-200" },
  { type: "WhatsApp", icon: MessageSquare,  cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" },
  { type: "Meeting",  icon: Users,          cls: "bg-violet-50 text-violet-700 ring-1 ring-violet-100" },
];

const TIME_SLOTS = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM"];

export default function SetMeeting() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <button onClick={() => navigate("/follow-ups")} className="hover:text-neutral-600">Follow-Ups</button>
            <ChevronRight className="size-3" />
            <span className="text-neutral-700 font-medium">Schedule Follow-Up</span>
          </div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/follow-ups")} className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ArrowLeft className="size-4 text-neutral-600" /></button>
              <h1 className="text-xl font-semibold text-neutral-900">Schedule Follow-Up</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => navigate("/follow-ups")} className="h-8 px-4 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button onClick={() => navigate("/follow-ups")} className="h-8 px-4 rounded-lg bg-neutral-900 text-xs font-medium text-white hover:bg-neutral-800">Save Follow-Up</button>
            </div>
          </div>

          <div className="max-w-2xl space-y-5">
            {/* Type selector */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Follow-Up Type</span></div>
              <div className="px-5 py-5">
                <div className="grid grid-cols-4 gap-3">
                  {TYPE_OPTS.map(({ type, icon: Icon, cls }) => (
                    <label key={type} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-neutral-200 cursor-pointer hover:bg-neutral-50 has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-50">
                      <input type="radio" name="futype" value={type} className="sr-only" defaultChecked={type === "Call"} />
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cls}`}><Icon className="size-5" /></div>
                      <span className="text-xs font-semibold text-neutral-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Linked entity & details */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Details</span></div>
              <div className="px-5 py-5 grid grid-cols-2 gap-4">
                <Field label="Link to" required>
                  <select className={SELECT}><option value="">Select entity type</option><option>Lead</option><option>Prospect</option><option>Quote</option><option>Booking</option></select>
                </Field>
                <Field label="Entity / Company" required>
                  <input className={INPUT} placeholder="Search or type…" defaultValue="ABC Exports Pvt. Ltd." />
                </Field>
                <Field label="Contact Person">
                  <input className={INPUT} placeholder="Who are you following up with?" defaultValue="Rajesh Kumar" />
                </Field>
                <Field label="Assigned To">
                  <select className={SELECT}><option>John Mehta</option><option>Priya Rao</option><option>Anita Singh</option></select>
                </Field>
                <div className="col-span-2">
                  <Field label="Subject / Note" required>
                    <textarea className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 resize-none h-20" placeholder="What do you plan to discuss?" defaultValue="Follow up on Quote QT-2024-0047. Ask if rates for JNPT→DXB were reviewed and if they want to proceed." />
                  </Field>
                </div>
                <Field label="Priority">
                  <select className={SELECT}><option>High</option><option>Normal</option><option>Low</option></select>
                </Field>
              </div>
            </div>

            {/* Date & time */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100"><span className="text-sm font-semibold text-neutral-900">Date & Time</span></div>
              <div className="px-5 py-5 space-y-4">
                <Field label="Due Date" required>
                  <input type="date" className={INPUT} />
                </Field>
                <div>
                  <label className="text-xs font-medium text-neutral-700 block mb-2">Time Slot</label>
                  <div className="grid grid-cols-7 gap-1.5">
                    {TIME_SLOTS.map((t) => (
                      <label key={t} className="flex items-center justify-center rounded-lg border border-neutral-200 py-2 text-[11px] font-medium text-neutral-600 cursor-pointer hover:bg-neutral-50 has-[:checked]:bg-neutral-900 has-[:checked]:text-white has-[:checked]:border-neutral-900">
                        <input type="radio" name="time" value={t} className="sr-only" defaultChecked={t === "3:00 PM"} />{t}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <Clock className="size-3.5" />
                  <span>Timezone: Asia/Kolkata (IST, UTC+5:30)</span>
                </div>
              </div>
            </div>

            {/* Meeting-specific */}
            <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-neutral-100 flex items-center gap-2">
                <CalendarClock className="size-4 text-violet-600" />
                <span className="text-sm font-semibold text-neutral-900">Meeting Details (optional)</span>
              </div>
              <div className="px-5 py-5 grid grid-cols-2 gap-4">
                <Field label="Location / Platform"><input className={INPUT} placeholder="e.g. Google Meet, Office, Client site" /></Field>
                <Field label="Duration (mins)"><select className={SELECT}><option>30</option><option>45</option><option>60</option><option>90</option><option>120</option></select></Field>
                <div className="col-span-2"><Field label="Agenda Notes"><textarea className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm placeholder-neutral-400 focus:outline-none resize-none h-16" placeholder="Meeting agenda…" /></Field></div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pb-8">
              <button onClick={() => navigate("/follow-ups")} className="h-9 px-5 rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-600 hover:bg-neutral-50">Cancel</button>
              <button onClick={() => navigate("/follow-ups")} className="h-9 px-5 rounded-lg bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800">Save Follow-Up</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
