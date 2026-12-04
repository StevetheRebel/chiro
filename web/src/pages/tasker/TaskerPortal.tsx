import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  Check,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
  UserRound,
  Wallet,
} from "lucide-react";
import { PortalShell } from "@/components/portals/PortalShell";

type TaskStatus = "available" | "accepted" | "picked-up" | "delivered";
type Task = {
  id: string;
  order: string;
  vendor: string;
  customer: string;
  pickup: string;
  dropoff: string;
  fee: number;
  distance: string;
  status: TaskStatus;
  date: string;
};
const seedTasks: Task[] = [
  {
    id: "T-2048",
    order: "CH-10482",
    vendor: "Market Greens",
    customer: "Wanjiku N.",
    pickup: "Nakuru CBD Market",
    dropoff: "Milimani Estate, Nakuru",
    fee: 180,
    distance: "3.2 km",
    status: "available",
    date: "Today, 10:42 AM",
  },
  {
    id: "T-2049",
    order: "CH-10491",
    vendor: "Home Basics",
    customer: "Peter K.",
    pickup: "Kenyatta Avenue",
    dropoff: "Section 58, Nakuru",
    fee: 220,
    distance: "4.8 km",
    status: "available",
    date: "Today, 11:15 AM",
  },
  {
    id: "T-2050",
    order: "CH-10503",
    vendor: "Town Appliances",
    customer: "Amina O.",
    pickup: "Nakuru CBD",
    dropoff: "Free Area, Nakuru",
    fee: 160,
    distance: "2.6 km",
    status: "available",
    date: "Today, 11:36 AM",
  },
];
const seedHistory: Task[] = [
  {
    id: "T-2039",
    order: "CH-10376",
    vendor: "Market Greens",
    customer: "David M.",
    pickup: "Nakuru CBD Market",
    dropoff: "Milimani Estate",
    fee: 180,
    distance: "3.1 km",
    status: "delivered",
    date: "Yesterday, 4:20 PM",
  },
  {
    id: "T-2035",
    order: "CH-10341",
    vendor: "Home Basics",
    customer: "Grace W.",
    pickup: "Kenyatta Avenue",
    dropoff: "Lanet, Nakuru",
    fee: 250,
    distance: "5.4 km",
    status: "delivered",
    date: "Yesterday, 1:05 PM",
  },
  {
    id: "T-2028",
    order: "CH-10298",
    vendor: "Market Greens",
    customer: "Brian T.",
    pickup: "Nakuru CBD Market",
    dropoff: "Section 58",
    fee: 200,
    distance: "4.0 km",
    status: "delivered",
    date: "2 Dec, 5:45 PM",
  },
];
const money = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;

export function TaskerPortal() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("chiro-tasker-tasks");
      return saved ? (JSON.parse(saved) as Task[]) : seedTasks;
    } catch {
      return seedTasks;
    }
  });
  const [history, setHistory] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("chiro-tasker-history");
      return saved ? (JSON.parse(saved) as Task[]) : seedHistory;
    } catch {
      return seedHistory;
    }
  });
  const [activeTaskId, setActiveTaskId] = useState<string | null>(() =>
    localStorage.getItem("chiro-tasker-active"),
  );
  const location = useLocation();
  const navigate = useNavigate();
  const view = location.pathname.endsWith("/tasks")
    ? "tasks"
    : location.pathname.endsWith("/history")
      ? "history"
      : "overview";
  useEffect(() => {
    localStorage.setItem("chiro-tasker-tasks", JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem("chiro-tasker-history", JSON.stringify(history));
  }, [history]);
  useEffect(() => {
    if (activeTaskId) localStorage.setItem("chiro-tasker-active", activeTaskId);
    else localStorage.removeItem("chiro-tasker-active");
  }, [activeTaskId]);

  const activeTask = useMemo(
    () => tasks.find((task) => task.id === activeTaskId),
    [tasks, activeTaskId],
  );
  const acceptTask = (id: string) => {
    if (activeTaskId) return;
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, status: "accepted" } : task,
      ),
    );
    setActiveTaskId(id);
  };
  const advanceTask = () => {
    if (!activeTask) return;
    if (activeTask.status === "accepted") {
      setTasks((current) =>
        current.map((task) =>
          task.id === activeTask.id ? { ...task, status: "picked-up" } : task,
        ),
      );
    } else if (activeTask.status === "picked-up") {
      const completed = {
        ...activeTask,
        status: "delivered" as const,
        date: "Just now",
      };
      setHistory((current) => [completed, ...current]);
      setTasks((current) =>
        current.filter((task) => task.id !== activeTask.id),
      );
      setActiveTaskId(null);
    }
  };
  const available = tasks.filter((task) => task.status === "available");
  const totalEarned = history.reduce((sum, task) => sum + task.fee, 0);

  return (
    <PortalShell
      section="Tasker"
      title="Tasker dashboard"
      subtitle="Manage your delivery tasks, one active delivery at a time."
      nav={[
        { to: "/tasker", label: "Overview", end: true },
        { to: "/tasker/tasks", label: "Available tasks" },
        { to: "/tasker/history", label: "Delivery history" },
      ]}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce8d9] bg-[#f0f6ee] px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-white text-forest">
            <UserRound className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">Tasker profile</p>
            <p className="text-xs text-[#708075]">
              James Mwangi · Nakuru, Kenya
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#28744e]">
          <span className="size-1.5 rounded-full bg-[#3a9b67]" /> Available for
          tasks
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          icon={<Truck className="size-4" />}
          label="Available tasks"
          value={String(available.length)}
          note="Ready for acceptance"
        />
        <Metric
          icon={<PackageCheck className="size-4" />}
          label="Completed deliveries"
          value={String(history.length)}
          note="Delivery history"
        />
        <Metric
          icon={<Wallet className="size-4" />}
          label="Demo earnings"
          value={money(totalEarned)}
          note="Based on completed sample tasks"
        />
      </div>

      {view === "overview" && (
        <>
          <div className="mt-7 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold">Current task</h2>
              <p className="mt-0.5 text-xs text-[#829087]">
                You can only hold one accepted task at a time.
              </p>
            </div>
            <button
              onClick={() => navigate("/tasker/tasks")}
              className="text-xs font-semibold text-forest hover:underline"
            >
              Browse tasks →
            </button>
          </div>
          {activeTask ? (
            <div className="mt-3 rounded-xl border border-[#dce8d9] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#829087]">
                    {activeTask.order} · {activeTask.id}
                  </p>
                  <p className="mt-1 text-base font-bold">
                    {activeTask.vendor}
                  </p>
                </div>
                <Status status={activeTask.status} />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Address
                  icon={<MapPin className="size-4" />}
                  label="Pickup"
                  value={activeTask.pickup}
                />
                <Address
                  icon={<MapPin className="size-4" />}
                  label="Drop-off"
                  value={activeTask.dropoff}
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0eb] pt-4">
                <p className="text-sm font-semibold">
                  Task fee: {money(activeTask.fee)}
                </p>
                <button
                  onClick={advanceTask}
                  className="rounded-lg bg-forest px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#10392e]"
                >
                  {activeTask.status === "accepted"
                    ? "Confirm pickup"
                    : "Mark as delivered"}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-dashed border-[#d8dfd7] bg-white p-6 text-center">
              <ShieldCheck className="mx-auto size-7 text-[#7b9a80]" />
              <p className="mt-2 text-sm font-semibold">No active task</p>
              <p className="mt-1 text-xs text-[#829087]">
                Accept one available task to begin. Other tasks will be locked
                until you finish it.
              </p>
              <button
                onClick={() => navigate("/tasker/tasks")}
                className="mt-3 rounded-lg bg-forest px-4 py-2 text-xs font-semibold text-white"
              >
                View available tasks
              </button>
            </div>
          )}
          <div className="mt-8 flex items-end justify-between">
            <div>
              <h2 className="text-base font-bold">Previous deliveries</h2>
              <p className="mt-0.5 text-xs text-[#829087]">
                Your most recent completed tasks.
              </p>
            </div>
            <button
              onClick={() => navigate("/tasker/history")}
              className="text-xs font-semibold text-forest hover:underline"
            >
              View all →
            </button>
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-[#e5eae3] bg-white">
            <table className="w-full min-w-170 text-left text-xs">
              <thead className="bg-[#f7f9f6] text-[10px] uppercase tracking-wider text-[#849087]">
                <tr>
                  {[
                    "Order",
                    "Vendor",
                    "Drop-off",
                    "Completed",
                    "Fee",
                    "Status",
                  ].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 4).map((task) => (
                  <tr key={task.id} className="border-t border-[#edf0eb]">
                    <td className="px-4 py-3 font-semibold">{task.order}</td>
                    <td className="px-4 py-3">{task.vendor}</td>
                    <td className="px-4 py-3">{task.dropoff}</td>
                    <td className="px-4 py-3 text-[#77847a]">{task.date}</td>
                    <td className="px-4 py-3 font-semibold">
                      {money(task.fee)}
                    </td>
                    <td className="px-4 py-3">
                      <Status status="delivered" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {view === "tasks" && (
        <>
          <div className="mt-7 flex items-end justify-between">
            <div>
              <h2 className="text-base font-bold">Available tasks</h2>
              <p className="mt-0.5 text-xs text-[#829087]">
                Review the route and fee before accepting.
              </p>
            </div>
            <span className="text-xs text-[#829087]">
              {available.length} tasks
            </span>
          </div>
          {activeTask && (
            <p className="mt-3 rounded-lg bg-[#fff6e8] px-3 py-2.5 text-xs text-[#8a5b18]">
              You already have an active task ({activeTask.order}). Complete it
              before accepting another.
            </p>
          )}
          <div className="mt-3 overflow-x-auto rounded-xl border border-[#e5eae3] bg-white">
            <table className="w-full min-w-190 text-left text-xs">
              <thead className="bg-[#f7f9f6] text-[10px] uppercase tracking-wider text-[#849087]">
                <tr>
                  {[
                    "Order / vendor",
                    "Pickup",
                    "Drop-off",
                    "Distance",
                    "Task fee",
                    "Action",
                  ].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {available.map((task) => (
                  <tr key={task.id} className="border-t border-[#edf0eb]">
                    <td className="px-4 py-3">
                      <b className="block">{task.order}</b>
                      <span className="mt-0.5 block text-[#829087]">
                        {task.vendor}
                      </span>
                    </td>
                    <td className="px-4 py-3">{task.pickup}</td>
                    <td className="px-4 py-3">{task.dropoff}</td>
                    <td className="px-4 py-3">{task.distance}</td>
                    <td className="px-4 py-3 font-semibold">
                      {money(task.fee)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        disabled={!!activeTaskId}
                        onClick={() => acceptTask(task.id)}
                        className="rounded-md bg-forest px-3 py-2 text-[11px] font-semibold text-white disabled:cursor-not-allowed disabled:bg-[#b9c5bc]"
                      >
                        Accept task
                      </button>
                    </td>
                  </tr>
                ))}
                {available.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-[#829087]"
                    >
                      No new tasks available right now.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
      {view === "history" && (
        <>
          <div className="mt-7">
            <h2 className="text-base font-bold">Delivery history</h2>
            <p className="mt-0.5 text-xs text-[#829087]">
              A record of your completed deliveries.
            </p>
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-[#e5eae3] bg-white">
            <table className="w-full min-w-170 text-left text-xs">
              <thead className="bg-[#f7f9f6] text-[10px] uppercase tracking-wider text-[#849087]">
                <tr>
                  {[
                    "Order",
                    "Vendor",
                    "Customer",
                    "Drop-off",
                    "Date",
                    "Fee",
                  ].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {history.map((task) => (
                  <tr key={task.id} className="border-t border-[#edf0eb]">
                    <td className="px-4 py-3 font-semibold">{task.order}</td>
                    <td className="px-4 py-3">{task.vendor}</td>
                    <td className="px-4 py-3">{task.customer}</td>
                    <td className="px-4 py-3">{task.dropoff}</td>
                    <td className="px-4 py-3 text-[#77847a]">{task.date}</td>
                    <td className="px-4 py-3 font-semibold">
                      {money(task.fee)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </PortalShell>
  );
}
function Metric({
  icon,
  label,
  value,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-xl border border-[#e5eae3] bg-white p-4">
      <div className="flex items-center gap-2 text-[#748278]">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="mt-3 font-heading text-2xl font-bold">{value}</p>
      <p className="mt-1 text-[10px] text-[#8a968d]">{note}</p>
    </div>
  );
}
function Address({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-2 rounded-lg bg-[#f7f9f6] p-3">
      <span className="text-[#6c8a70]">{icon}</span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[#879389]">
          {label}
        </p>
        <p className="mt-0.5 text-xs font-semibold">{value}</p>
      </div>
    </div>
  );
}
function Status({ status }: { status: TaskStatus }) {
  const map = {
    available: "Available",
    accepted: "Accepted",
    "picked-up": "Picked up",
    delivered: "Delivered",
  };
  const style =
    status === "delivered"
      ? "bg-[#eaf5ed] text-[#28744e]"
      : status === "available"
        ? "bg-[#f2f4f1] text-[#657168]"
        : "bg-[#edf3fb] text-[#416b9c]";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${style}`}
    >
      {status === "delivered" && <Check className="size-3" />}
      {map[status]}
    </span>
  );
}
