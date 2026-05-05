import Sidebar from "@/components/Sidebar";
import { Settings as SettingsIcon, User, Bell, Shield, CreditCard, Users, Palette, Globe, ChevronRight } from "lucide-react";

const SECTIONS = [
  {
    title: "Account",
    items: [
      { icon: User,      label: "Profile",            desc: "Your name, role, photo, and contact info" },
      { icon: Shield,    label: "Security",           desc: "Password, two-factor authentication, sessions" },
      { icon: Bell,      label: "Notifications",      desc: "Email and in-app alerts for follow-ups and bookings" },
    ],
  },
  {
    title: "Workspace",
    items: [
      { icon: Users,     label: "Team & Permissions", desc: "Invite members and manage roles" },
      { icon: Palette,   label: "Branding",           desc: "Logo, colors, and quote/invoice templates" },
      { icon: Globe,     label: "Locale",             desc: "Time zone, currency, and date formats" },
      { icon: CreditCard,label: "Billing",            desc: "Plan, invoices, and payment methods" },
    ],
  },
];

export default function Settings() {
  return (
    <div className="min-h-screen flex bg-neutral-50 font-['Inter']">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-14 flex items-center justify-between border-b border-neutral-200 bg-white px-6 shrink-0">
          <div className="flex items-center gap-2">
            <SettingsIcon className="size-4 text-neutral-500" />
            <h1 className="text-base font-semibold text-neutral-900">Settings</h1>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-3xl space-y-6">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2 px-1">
                  {section.title}
                </h2>
                <div className="rounded-2xl border border-neutral-200 bg-white divide-y divide-neutral-100 shadow-sm">
                  {section.items.map(({ icon: Icon, label, desc }) => (
                    <button
                      key={label}
                      className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-neutral-50 transition first:rounded-t-2xl last:rounded-b-2xl"
                    >
                      <div className="size-9 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0">
                        <Icon className="size-4 text-neutral-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-neutral-900">{label}</div>
                        <div className="text-xs text-neutral-500 truncate">{desc}</div>
                      </div>
                      <ChevronRight className="size-4 text-neutral-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
              This is a wireframe preview — settings actions are not wired to a backend.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
