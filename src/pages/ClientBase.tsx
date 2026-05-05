import React from "react";
import { useLocation } from "wouter";
import {
  Search, Bell, Plus, Filter, ChevronLeft, ChevronRight, MoreHorizontal,
  ExternalLink, Phone, Mail, MessageSquare, Building2, MapPin, Ship, Plane,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";

type ClientType = "Exporter" | "Importer" | "Both";
type Client = {
  id: string; initials: string; company: string; contact: string;
  city: string; country: string; type: ClientType; activeJobs: number;
  totalRevenue: string; preferredMode: "Sea" | "Air" | "Both"; lastActivity: string;
};

const CLIENTS: Client[] = [
  { id: "C-001", initials: "AE", company: "ABC Exports Pvt. Ltd.",   contact: "Rajesh Kumar",    city: "Mumbai",    country: "India",    type: "Exporter", activeJobs: 3, totalRevenue: "$148K", preferredMode: "Sea", lastActivity: "2h ago"   },
  { id: "C-002", initials: "GF", company: "Gulf Fabrics LLC",        contact: "Noor Al-Hassan",  city: "Dubai",     country: "UAE",      type: "Importer", activeJobs: 1, totalRevenue: "$82K",  preferredMode: "Air", lastActivity: "Yesterday" },
  { id: "C-003", initials: "SS", company: "Sunrise Steel Co.",       contact: "Anil Sharma",     city: "Ahmedabad", country: "India",    type: "Both",     activeJobs: 2, totalRevenue: "$211K", preferredMode: "Sea", lastActivity: "5h ago"   },
  { id: "C-004", initials: "VP", company: "Vertex Pharma Ltd.",      contact: "Dr. S. Mehta",    city: "Hyderabad", country: "India",    type: "Exporter", activeJobs: 2, totalRevenue: "$96K",  preferredMode: "Air", lastActivity: "2 days"   },
  { id: "C-005", initials: "NA", company: "Nordic Agro AS",          contact: "Erik Strand",     city: "Oslo",      country: "Norway",   type: "Importer", activeJobs: 1, totalRevenue: "$54K",  preferredMode: "Sea", lastActivity: "3 days"   },
  { id: "C-006", initials: "CS", company: "Continental Steel GmbH",  contact: "Georg Müller",    city: "Hamburg",   country: "Germany",  type: "Importer", activeJobs: 1, totalRevenue: "$127K", preferredMode: "Sea", lastActivity: "1 week"   },
  { id: "C-007", initials: "PM", company: "Pacific Movers Pte. Ltd.",contact: "K. Tanaka",       city: "Singapore", country: "Singapore",type: "Both",     activeJobs: 0, totalRevenue: "$73K",  preferredMode: "Sea", lastActivity: "2 weeks"  },
  { id: "C-008", initials: "SA", company: "Sunrise Apparel Ltd.",    contact: "Vivek Joshi",     city: "Delhi",     country: "India",    type: "Exporter", activeJobs: 1, totalRevenue: "$41K",  preferredMode: "Air", lastActivity: "3 days"   },
];

const TYPE_COLOR: Record<ClientType, string> = {
  Exporter: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",
  Importer: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",
  Both:     "bg-violet-50 text-violet-700 ring-1 ring-violet-100",
};

export default function ClientBase() {
  const [, navigate] = useLocation();
  const [search, setSearch] = React.useState("");

  const filtered = CLIENTS.filter(c =>
    c.company.toLowerCase().includes(search.toLowerCase()) ||
    c.contact.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 bg-white shrink-0">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 w-80">
            <Search className="size-4 text-neutral-400" />
            <input className="flex-1 bg-transparent text-sm text-neutral-700 placeholder-neutral-400 outline-none" placeholder="Search clients…" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100"><Bell className="size-4 text-neutral-600" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"><Plus className="size-4" /> Add Client</button>
          </div>
        </header>

        <main className="flex-1 overflow-auto px-6 py-6">
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-neutral-900">Client Base</h1>
            <p className="text-sm text-neutral-500 mt-0.5">{filtered.length} clients · Admin view</p>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-600 hover:bg-neutral-50"><Filter className="size-3.5" /> Filters</button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Type: All <span className="ml-1 text-neutral-400">▾</span></button>
            <button className="inline-flex items-center gap-1 h-8 rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-600 hover:bg-neutral-50">Country: All <span className="ml-1 text-neutral-400">▾</span></button>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[11px] uppercase tracking-wide text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="text-left font-medium px-4 py-2.5">Company</th>
                  <th className="text-left font-medium px-2 py-2.5">Location</th>
                  <th className="text-left font-medium px-2 py-2.5">Type</th>
                  <th className="text-left font-medium px-2 py-2.5">Mode</th>
                  <th className="text-right font-medium px-2 py-2.5">Active Jobs</th>
                  <th className="text-right font-medium px-2 py-2.5">Total Revenue</th>
                  <th className="text-left font-medium px-2 py-2.5">Last Activity</th>
                  <th className="px-4 py-2.5 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-neutral-50/70 group cursor-pointer">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 border border-neutral-200 text-[10px] font-semibold text-neutral-600">{c.initials}</div>
                        <div>
                          <div className="text-sm font-medium text-neutral-900">{c.company}</div>
                          <div className="text-[11px] text-neutral-400">{c.contact}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-1 text-xs text-neutral-600"><MapPin className="size-3 text-neutral-400" />{c.city}, {c.country}</div>
                    </td>
                    <td className="px-2 py-3"><span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium ${TYPE_COLOR[c.type]}`}>{c.type}</span></td>
                    <td className="px-2 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs ${c.preferredMode === "Sea" ? "text-blue-600" : c.preferredMode === "Air" ? "text-sky-600" : "text-neutral-600"}`}>
                        {c.preferredMode === "Sea" ? <Ship className="size-3.5" /> : c.preferredMode === "Air" ? <Plane className="size-3.5" /> : null}
                        {c.preferredMode}
                      </span>
                    </td>
                    <td className="px-2 py-3 text-right"><span className={`text-sm font-semibold ${c.activeJobs > 0 ? "text-emerald-700" : "text-neutral-400"}`}>{c.activeJobs}</span></td>
                    <td className="px-2 py-3 text-right"><span className="text-sm font-bold text-neutral-900">{c.totalRevenue}</span></td>
                    <td className="px-2 py-3 text-xs text-neutral-500">{c.lastActivity}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                        <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><Phone className="size-3 text-neutral-500" /></button>
                        <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><Mail className="size-3 text-neutral-500" /></button>
                        <button className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50"><MoreHorizontal className="size-3.5 text-neutral-500" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
              <span className="text-xs text-neutral-500">Showing {filtered.length} of {CLIENTS.length}</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
