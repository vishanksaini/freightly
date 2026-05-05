import React from "react";
import { useLocation } from "wouter";
import {
  Ship, Plane, Search, Filter, Plus, ChevronLeft, ChevronRight,
  ArrowUpFromLine, ArrowDownToLine, MoreHorizontal, ExternalLink,
  Clock, AlertTriangle, CheckCircle2, Package, Bell,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type ShipmentType = "Export" | "Import";
type BookingStatus = "Booked" | "Pickup" | "Origin port" | "In transit" | "At destination" | "Delivered";
type DelayStatus = "On time" | "Delayed" | "At risk" | "Delivered";
type Mode = "Sea" | "Air";

type Booking = {
  id: string; blNum: string; type: ShipmentType; client: string; clientInitials: string;
  mode: Mode; pol: string; polPort: string; etd: string; pod: string; podPort: string;
  eta: string; carrier: string; cargo: string; teus: number; cargoWeight: string;
  progress: BookingStatus; progressStep: number; status: DelayStatus; owner: string; ownerInitials: string;
};

const STEPS: BookingStatus[] = ["Booked", "Pickup", "Origin port", "In transit", "At destination", "Delivered"];

const BOOKINGS: Booking[] = [
  { id: "BK-2041", blNum: "MSCU 7842310", type: "Export", client: "ABC Exports", clientInitials: "AE", mode: "Sea", pol: "INBOM", polPort: "Mumbai", etd: "22 Apr", pod: "AEDXB", podPort: "Dubai", eta: "01 May", carrier: "MSC", cargo: "1×40'HC · Textiles", teus: 2, cargoWeight: "18,400 kg", progress: "In transit", progressStep: 3, status: "On time", owner: "John Mehta", ownerInitials: "JM" },
  { id: "BK-2042", blNum: "LH 7612045", type: "Import", client: "Vertex Pharma", clientInitials: "VP", mode: "Air", pol: "DEHAM", polPort: "Hamburg", etd: "24 Apr", pod: "INHYD", podPort: "Hyderabad", eta: "25 Apr", carrier: "Lufthansa Cargo", cargo: "AWB · Pharma samples", teus: 0, cargoWeight: "340 kg", progress: "At destination", progressStep: 4, status: "On time", owner: "Anita Singh", ownerInitials: "AS" },
  { id: "BK-2043", blNum: "OOLU 2234891", type: "Export", client: "Pacific Movers", clientInitials: "PM", mode: "Sea", pol: "INMAA", polPort: "Chennai", etd: "18 Apr", pod: "SGSIN", podPort: "Singapore", eta: "26 Apr", carrier: "ONE", cargo: "2×20'GP · Machinery", teus: 2, cargoWeight: "24,600 kg", progress: "Delivered", progressStep: 5, status: "Delivered", owner: "John Mehta", ownerInitials: "JM" },
  { id: "BK-2044", blNum: "HLCU 9918542", type: "Import", client: "Continental Steel", clientInitials: "CS", mode: "Sea", pol: "NLRTM", polPort: "Rotterdam", etd: "20 Apr", pod: "INNSA", podPort: "Nhava Sheva", eta: "08 May", carrier: "Hapag-Lloyd", cargo: "1×40'HC · Steel coils", teus: 2, cargoWeight: "26,000 kg", progress: "Origin port", progressStep: 2, status: "On time", owner: "John Mehta", ownerInitials: "JM" },
  { id: "BK-2045", blNum: "EK 4512087", type: "Export", client: "Sunrise Apparel", clientInitials: "SA", mode: "Air", pol: "INDEL", polPort: "Delhi", etd: "26 Apr", pod: "GBLON", podPort: "London LHR", eta: "27 Apr", carrier: "Emirates SkyCargo", cargo: "AWB · Garments", teus: 0, cargoWeight: "620 kg", progress: "In transit", progressStep: 3, status: "Delayed", owner: "Priya Rao", ownerInitials: "PR" },
  { id: "BK-2046", blNum: "MAEU 4471932", type: "Import", client: "Nordic Freight", clientInitials: "NF", mode: "Sea", pol: "DEBRV", polPort: "Bremen", etd: "28 Apr", pod: "INMAA", podPort: "Chennai", eta: "18 May", carrier: "Maersk", cargo: "1×20'GP · Auto parts", teus: 1, cargoWeight: "11,200 kg", progress: "Booked", progressStep: 0, status: "On time", owner: "Nordic Freight", ownerInitials: "NF" },
  { id: "BK-2047", blNum: "SILU 8831045", type: "Export", client: "Greenhill Foods", clientInitials: "GF", mode: "Sea", pol: "INBOM", polPort: "Mumbai", etd: "30 Apr", pod: "SGSIN", podPort: "Singapore", eta: "10 May", carrier: "Singapore Lines", cargo: "1×40'RF · Frozen goods", teus: 2, cargoWeight: "16,800 kg", progress: "Pickup", progressStep: 1, status: "On time", owner: "Priya Rao", ownerInitials: "PR" },
];

const STATUS_TABS = ["All", "Booked", "Pickup", "In transit", "At destination", "Delivered", "Delayed"];

const DELAY_CONFIG: Record<DelayStatus, { cls: string; icon: React.ReactNode }> = {
  "On time":  { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100", icon: <CheckCircle2 className="size-3" /> },
  "Delayed":  { cls: "bg-red-50 text-red-700 ring-1 ring-red-100",             icon: <AlertTriangle className="size-3" /> },
  "At risk":  { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",       icon: <Clock className="size-3" /> },
  "Delivered":{ cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",          icon: <Package className="size-3" /> },
};

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {STEPS.map((s, i) => {
        const done = i < step; const active = i === step;
        return (
          <div key={s} className="flex items-center">
            <div className={`w-2 h-2 rounded-full transition-all ${done ? "bg-blue-500" : active ? "bg-blue-500 ring-2 ring-offset-1 ring-blue-200" : "bg-slate-200"}`} title={s} />
            {i < STEPS.length - 1 && <div className={`w-3.5 h-0.5 ${done ? "bg-blue-500" : "bg-slate-200"}`} />}
          </div>
        );
      })}
    </div>
  );
}

export default function BookingList() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search bookings, BL, client…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button onClick={() => navigate("/bookings/new")} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> New Booking</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Bookings</h1>
            <p className="text-sm text-neutral-500 mt-0.5">24 active bookings · 7 in transit · 2 delayed</p>
          </div>

          <div className="flex gap-1 border-b border-neutral-200 mb-4 overflow-x-auto">
            {STATUS_TABS.map((tab, i) => (
              <button key={tab} className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition ${i === 0 ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>{tab}</button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Filter className="size-3.5" /> Filters</button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Mode: All <span className="ml-1 text-neutral-400">▾</span></button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Carrier: All <span className="ml-1 text-neutral-400">▾</span></button>
            <div className="ml-auto"><button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">↓ Export</button></div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="text-left font-medium px-4 py-2.5">Booking</th>
                  <th className="text-left font-medium px-2 py-2.5">Client</th>
                  <th className="text-left font-medium px-2 py-2.5">Mode</th>
                  <th className="text-left font-medium px-2 py-2.5">Route</th>
                  <th className="text-left font-medium px-2 py-2.5">Carrier</th>
                  <th className="text-left font-medium px-2 py-2.5">Cargo</th>
                  <th className="text-left font-medium px-2 py-2.5">ETD / ETA</th>
                  <th className="text-left font-medium px-2 py-2.5">Progress</th>
                  <th className="text-left font-medium px-2 py-2.5">Status</th>
                  <th className="px-4 py-2.5 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {BOOKINGS.map((bk) => {
                  const dc = DELAY_CONFIG[bk.status];
                  return (
                    <tr key={bk.id} onClick={() => navigate(`/bookings/${bk.id}`)} className="hover:bg-neutral-50/70 cursor-pointer group">
                      <td className="px-4 py-3">
                        <div>
                          <span className="font-mono text-xs font-semibold text-neutral-800">{bk.id}</span>
                          <div className="text-[11px] text-neutral-400 mt-0.5">{bk.blNum}</div>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{bk.clientInitials}</div>
                          <div>
                            <div className="text-xs font-medium text-neutral-900">{bk.client}</div>
                            <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${bk.type === "Export" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"}`}>
                              {bk.type === "Export" ? <ArrowUpFromLine className="size-2" /> : <ArrowDownToLine className="size-2" />}{bk.type}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <span className={`inline-flex items-center gap-1 text-xs ${bk.mode === "Sea" ? "text-blue-600" : "text-sky-600"}`}>
                          {bk.mode === "Sea" ? <Ship className="size-3.5" /> : <Plane className="size-3.5" />}{bk.mode}
                        </span>
                      </td>
                      <td className="px-2 py-3">
                        <div className="text-xs">
                          <div className="font-semibold text-neutral-800 font-mono">{bk.pol} → {bk.pod}</div>
                          <div className="text-neutral-400 text-[11px]">{bk.polPort} → {bk.podPort}</div>
                        </div>
                      </td>
                      <td className="px-2 py-3"><span className="text-xs text-neutral-700">{bk.carrier}</span></td>
                      <td className="px-2 py-3">
                        <div className="text-xs">
                          <div className="text-neutral-700">{bk.cargo}</div>
                          <div className="text-neutral-400 text-[11px]">{bk.cargoWeight}</div>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <div className="text-xs text-neutral-600">
                          <div>ETD {bk.etd}</div>
                          <div className="text-neutral-400">ETA {bk.eta}</div>
                        </div>
                      </td>
                      <td className="px-2 py-3"><ProgressBar step={bk.progressStep} /></td>
                      <td className="px-2 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${dc.cls}`}>{dc.icon} {bk.status}</span></td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                          <button onClick={() => navigate(`/bookings/${bk.id}`)} className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><ExternalLink className="size-3.5 text-neutral-500" /></button>
                          <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-3.5 text-neutral-500" /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing 1–7 of 24</span>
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
