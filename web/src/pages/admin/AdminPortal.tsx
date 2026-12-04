import { PortalShell } from "@/components/portals/PortalShell";
import { CheckCircle2, ClipboardList, Store, Users } from "lucide-react";

export function AdminPortal() {
  return (
    <PortalShell
      section="Admin"
      title="Admin overview"
      subtitle="A quick view of marketplace activity and operations."
      nav={[{ to: "/admin", label: "Overview", end: true }]}
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric
          icon={<Users className="size-4" />}
          label="Registered users"
          value="1,284"
        />
        <Metric
          icon={<Store className="size-4" />}
          label="Active vendors"
          value="48"
        />
        <Metric
          icon={<ClipboardList className="size-4" />}
          label="Orders today"
          value="86"
        />
        <Metric
          icon={<CheckCircle2 className="size-4" />}
          label="Deliveries completed"
          value="64"
        />
      </div>
      <section className="mt-8 rounded-xl border border-[#e5eae3] bg-white">
        <div className="border-b border-[#edf0eb] p-4">
          <h2 className="text-sm font-bold">Vendor applications</h2>
          <p className="mt-1 text-xs text-[#829087]">
            Sample review queue for the admin workflow.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-140 text-left text-xs">
            <thead className="bg-[#f7f9f6] text-[10px] uppercase tracking-wider text-[#849087]">
              <tr>
                {["Vendor", "Category", "Submitted", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Fresh Farm Supplies", "Groceries", "Today", "Pending review"],
                [
                  "Nakuru Home Store",
                  "Household",
                  "Yesterday",
                  "Pending review",
                ],
                ["Tech Corner", "Electronics", "2 Dec", "Approved"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-[#edf0eb]">
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3">
                      <span
                        className={
                          i === 3
                            ? "rounded-full bg-[#f2f4f1] px-2.5 py-1 text-[10px] font-semibold text-[#647168]"
                            : ""
                        }
                      >
                        {cell}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PortalShell>
  );
}
function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-[#e5eae3] bg-white p-4">
      <div className="flex items-center gap-2 text-[#748278]">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="mt-3 font-heading text-2xl font-bold">{value}</p>
    </div>
  );
}
