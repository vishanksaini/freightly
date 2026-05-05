import React from "react";
import { useLocation } from "wouter";
import { Search, Bell, Plus, Filter, Ship, Plane, MapPin, ChevronRight } from "lucide-react";
import Sidebar from "@/components/Sidebar";

type PortMode = "Sea" | "Air" | "Both";
type Port = {
  code: string; name: string; city: string; country: string; mode: PortMode;
  region: string; activeBookings: number; avgTransit: string;
};

const PORTS: Port[] = [
  { code: "INJNPT", name: "Jawaharlal Nehru Port",     city: "Navi Mumbai",  country: "India",        mode: "Sea",  region: "South Asia",   activeBookings: 31, avgTransit: "18 days" },
  { code: "INBOM",  name: "Mumbai Port",                city: "Mumbai",       country: "India",        mode: "Sea",  region: "South Asia",   activeBookings: 18, avgTransit: "20 days" },
  { code: "AEDXB",  name: "Jebel Ali Port",             city: "Dubai",        country: "UAE",          mode: "Sea",  region: "Middle East",  activeBookings: 24, avgTransit: "—" },
  { code: "DXB",    name: "Dubai International Airport",city: "Dubai",        country: "UAE",          mode: "Air",  region: "Middle East",  activeBookings: 14, avgTransit: "1-2 days" },
  { code: "SGSIN",  name: "Port of Singapore",          city: "Singapore",    country: "Singapore",    mode: "Sea",  region: "Southeast Asia",activeBookings: 19, avgTransit: "—" },
  { code: "DEHAM",  name: "Port of Hamburg",            city: "Hamburg",      country: "Germany",      mode: "Sea",  region: "Europe",       activeBookings: 12, avgTransit: "22 days" },
  { code: "BOM",    name: "CSIA Mumbai Airport",        city: "Mumbai",       country: "India",        mode: "Air",  region: "South Asia",   activeBookings: 22, avgTransit: "1-2 days" },
  { code: "INDEL",  name: "Indira Gandhi Int'l Airport",city: "Delhi",        country: "India",        mode: "Air",  region: "South Asia",   activeBookings: 17, avgTransit: "1-2 days" },
  { code: "GBLON",  name: "Heathrow Airport",           city: "London",       country: "United Kingdom",mode: "Air", region: "Europe",       activeBookings: 9,  avgTransit: "1-2 days" },
  { code: "NLRTM",  name: "Port of Rotterdam",          city: "Rotterdam",    country: "Netherlands",  mode: "Sea",  region: "Europe",       activeBookings: 8,  avgTransit: "21 days" },
  { code: "INMAA",  name: "Chennai Port",               city: "Chennai",      country: "India",        mode: "Sea",  region: "South Asia",   activeBookings: 11, avgTransit: "16 days" },
  { code: "USALB",  name: "Port of Long Beach",         city: "Long Beach",   country: "USA",          mode: "Sea",  region: "North America",activeBookings: 7,  avgTransit: "—" },
];

const REGIONS = ["All", "South Asia", "Middle East", "Southeast Asia", "Europe", "North America"];
const MODE_TABS = [
  { label: "All Ports", icon: null },
  { label: "Sea",       icon: Ship },
  { label: "Air",       icon: Plane },
];

export default function PortsLocations() {
  const [activeRegion, setActiveRegion] = React.useState("All");
  const [activeMode, setActiveMode] = React.useState("All Ports");

  const filtered = PORTS.filter(p => {
    const matchRegion = activeRegion === "All" || p.region === activeRegion;
    const matchMode = activeMode === "All Ports" || p.mode === activeMode || (activeMode === "Sea" && p.mode === "Both") || (activeMode === "Air" && p.mode === "Both");
    return matchRegion && matchMode;
  });

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <span className="text-sm text-neutral-400">Search ports, airports…</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> Add Port</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Ports & Locations</h1>
            <p className="text-sm text-neutral-500 mt-0.5">{PORTS.length} locations configured · Admin view</p>
          </div>

          {/* Mode tabs */}
          <div className="flex gap-2 mb-4">
            {MODE_TABS.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => setActiveMode(label)}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition ${activeMode === label ? "bg-neutral-900 text-white" : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"}`}>
                {Icon && <Icon className="size-3.5" />}{label}
              </button>
            ))}
          </div>

          {/* Region filter */}
          <div className="flex gap-1 border-b border-neutral-200 mb-4">
            {REGIONS.map((r) => (
              <button key={r} onClick={() => setActiveRegion(r)}
                className={`px-3 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 -mb-px transition ${activeRegion === r ? "border-neutral-900 text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}>
                {r}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="text-left font-medium px-4 py-2.5">Port / Airport</th>
                  <th className="text-left font-medium px-2 py-2.5">Code</th>
                  <th className="text-left font-medium px-2 py-2.5">Location</th>
                  <th className="text-left font-medium px-2 py-2.5">Mode</th>
                  <th className="text-left font-medium px-2 py-2.5">Region</th>
                  <th className="text-right font-medium px-2 py-2.5">Active Bookings</th>
                  <th className="text-left font-medium px-2 py-2.5">Avg Transit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((p) => (
                  <tr key={p.code} className="hover:bg-neutral-50/70 group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`flex size-8 shrink-0 items-center justify-center rounded-md border text-neutral-500 ${p.mode === "Air" ? "bg-sky-50 border-sky-100" : "bg-blue-50 border-blue-100"}`}>
                          {p.mode === "Air" ? <Plane className="size-4 text-sky-500" /> : <Ship className="size-4 text-blue-500" />}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-neutral-900">{p.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-3"><span className="font-mono text-xs font-semibold text-neutral-800 bg-neutral-100 px-2 py-0.5 rounded">{p.code}</span></td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-1 text-xs text-neutral-600"><MapPin className="size-3 text-neutral-400" />{p.city}, {p.country}</div>
                    </td>
                    <td className="px-2 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs ${p.mode === "Sea" ? "text-blue-600" : p.mode === "Air" ? "text-sky-600" : "text-neutral-600"}`}>
                        {p.mode === "Sea" ? <Ship className="size-3.5" /> : p.mode === "Air" ? <Plane className="size-3.5" /> : null}
                        {p.mode}
                      </span>
                    </td>
                    <td className="px-2 py-3 text-xs text-neutral-600">{p.region}</td>
                    <td className="px-2 py-3 text-right">
                      <span className={`text-sm font-semibold ${p.activeBookings > 0 ? "text-emerald-700" : "text-neutral-400"}`}>{p.activeBookings}</span>
                    </td>
                    <td className="px-2 py-3 text-xs text-neutral-600">{p.avgTransit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing {filtered.length} of {PORTS.length} ports</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
