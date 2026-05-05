import { Link, useLocation } from "wouter";
import {
  Anchor,
  LayoutDashboard,
  Users,
  CalendarClock,
  TrendingUp,
  FileText,
  Package2,
  Briefcase,
  UserRound,
  BarChart2,
  Receipt,
  Database,
  MapPin,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard",  path: "/",          badge: null },
  { icon: Users,           label: "Leads",       path: "/leads",     badge: "12" },
  { icon: CalendarClock,   label: "Follow-Ups",  path: "/follow-ups",badge: "4",  badgeRed: true },
  { icon: TrendingUp,      label: "Prospects",   path: "/prospects", badge: "23" },
  { icon: FileText,        label: "Quotes",      path: "/quotes",    badge: "5"  },
  { icon: Package2,        label: "Bookings",    path: "/bookings",  badge: null },
  { icon: Briefcase,       label: "Jobs",        path: "/jobs",      badge: null },
  { icon: UserRound,       label: "Customers",   path: "/clients",   badge: null },
  { icon: Receipt,         label: "Invoices",    path: "/invoices",  badge: null },
  { icon: BarChart2,       label: "Reports",     path: "/reports",   badge: null },
];

const ADMIN_NAV = [
  { icon: Database, label: "Client Base", path: "/client-base", badge: "Admin" },
  { icon: MapPin,   label: "Ports",        path: "/ports",       badge: null },
  { icon: Settings, label: "Settings",     path: "/settings",    badge: null },
];

export default function Sidebar() {
  const [location] = useLocation();

  function isActive(path: string) {
    if (path === "/") return location === "/";
    return location === path || location.startsWith(path + "/");
  }

  return (
    <aside className="w-56 shrink-0 border-r border-neutral-200 bg-white flex flex-col">
      <div className="h-14 flex items-center gap-2 px-4 border-b border-neutral-200">
        <div className="w-8 h-8 rounded-md bg-neutral-900 flex items-center justify-center">
          <Anchor className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-sm font-semibold text-neutral-900 leading-tight">Freightly</div>
          <div className="text-[10px] text-neutral-500 leading-tight">CRM · v1.0</div>
        </div>
      </div>

      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.label}
              href={item.path}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition ${
                active
                  ? "bg-neutral-900 text-white font-medium"
                  : "text-neutral-600 hover:bg-neutral-100"
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span
                  className={`text-[10px] font-semibold rounded-full px-1.5 py-0.5 min-w-[20px] text-center ${
                    item.badgeRed
                      ? "bg-red-500 text-white"
                      : active
                      ? "bg-white/20 text-white"
                      : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-3 pb-1 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
          Admin
        </div>
        {ADMIN_NAV.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.label}
              href={item.path}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition ${
                active
                  ? "bg-neutral-900 text-white font-medium"
                  : "text-neutral-600 hover:bg-neutral-100"
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={`text-[10px] font-semibold rounded-md px-1.5 py-0.5 ${
                  active ? "bg-white/20 text-white" : "bg-violet-100 text-violet-700"
                }`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-neutral-200 px-3 py-3 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-semibold text-amber-800">
          JM
        </div>
        <div className="min-w-0">
          <div className="text-xs font-medium text-neutral-900 truncate">John Mehta</div>
          <div className="text-[10px] text-neutral-500 truncate">Sales · Mumbai</div>
        </div>
      </div>
    </aside>
  );
}
