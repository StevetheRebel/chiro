import type { ReactNode } from "react";
import { Link, useLocation } from "react-router";
import {
  Activity,
  Bell,
  ChevronRight,
  CircleHelp,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShoppingBag,
  Users,
  Bike,
  Store,
  ShieldCheck,
} from "lucide-react";

type Role = "Admin" | "Vendor" | "Rider";

const roleLinks: Record<
  Role,
  { label: string; href: string; icon: typeof LayoutDashboard }[]
> = {
  Admin: [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Vendors", href: "/admin/vendors", icon: Store },
    { label: "Customers", href: "/admin/customers", icon: Users },
    { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  ],
  Vendor: [
    { label: "Overview", href: "/vendor", icon: LayoutDashboard },
    { label: "Products", href: "/vendor/products", icon: ShoppingBag },
    { label: "Orders", href: "/vendor/orders", icon: Store },
  ],
  Rider: [
    { label: "My deliveries", href: "/rider", icon: Bike },
    { label: "Delivery history", href: "/rider/history", icon: Activity },
  ],
};

const roleIcon = { Admin: ShieldCheck, Vendor: Store, Rider: Bike };

export function PortalLayout({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const location = useLocation();
  const RoleIcon = roleIcon[role];
  return (
    <div className="min-h-screen bg-[#f6f7f9] text-slate-900 md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="grid size-10 place-items-center rounded-xl bg-emerald-700 text-white">
            <span className="text-xl font-bold">c</span>
          </div>
          <div>
            <p className="text-xl font-bold tracking-tight">chiro</p>
            <p className="text-xs text-slate-500">Marketplace</p>
          </div>
        </div>
        <div className="px-4 py-6">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-emerald-50 p-3">
            <div className="grid size-10 place-items-center rounded-lg bg-emerald-700 text-white">
              <RoleIcon size={19} />
            </div>
            <div>
              <p className="text-sm font-semibold">{role} portal</p>
              <p className="text-xs text-slate-500">Workspace</p>
            </div>
          </div>
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
            Workspace
          </p>
          <nav className="space-y-1">
            {roleLinks[role].map(({ label, href, icon: Icon }) => {
              const active = location.pathname === href;
              return (
                <Link
                  key={href}
                  to={href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? "bg-emerald-700 text-white" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  <Icon size={17} />
                  {label}
                  {active && <ChevronRight className="ml-auto" size={15} />}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto border-t border-slate-100 p-4">
          <a
            href="mailto:support@chiro.example"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50"
          >
            <CircleHelp size={17} /> Help & support
          </a>
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50">
            <Settings size={17} /> Settings
          </button>
          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50"
          >
            <LogOut size={17} /> Back to marketplace
          </Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-9">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-slate-500 md:hidden"
              aria-label="Menu"
            >
              <Menu />
            </button>
            <div>
              <p className="text-xs text-slate-400">Chiro / {role}</p>
              <h1 className="text-lg font-bold">{role} workspace</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-orange-500" />
            </button>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <div className="grid size-9 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
                {role[0]}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">{role} account</p>
                <p className="text-xs text-slate-500">Demo workspace</p>
              </div>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-360 p-5 md:p-9">
          {children}
          <footer className="mt-12 border-t border-slate-200 pt-5 text-xs text-slate-400">
            © {new Date().getFullYear()} Chiro Marketplace · Portal preview
          </footer>
        </main>
      </div>
    </div>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-emerald-700">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
}: {
  label: string;
  value: string;
  change: string;
  icon: typeof Activity;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
          <Icon size={19} />
        </span>
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-emerald-700">{change}</p>
    </div>
  );
}

export function StatusPill({ children }: { children: string }) {
  const positive = [
    "Delivered",
    "Approved",
    "Active",
    "Completed",
    "Ready",
  ].includes(children);
  const warning = ["Pending", "Awaiting pickup", "In progress"].includes(
    children,
  );
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${positive ? "bg-emerald-50 text-emerald-700" : warning ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}
    >
      {children}
    </span>
  );
}
