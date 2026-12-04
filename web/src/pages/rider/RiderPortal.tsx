import { useState } from "react";
import {
  Bike,
  Check,
  Clock3,
  MapPin,
  Navigation,
  PackageCheck,
  Phone,
  Route,
  X,
} from "lucide-react";
import {
  PageHeading,
  PortalLayout,
  StatCard,
  StatusPill,
} from "@/components/portals/PortalLayout";

const initialDeliveries = [
  {
    id: "CHI-2048",
    customer: "Amina Wanjiku",
    phone: "+254 712 345 678",
    pickup: "Green Basket Grocers, Kilimani",
    dropoff: "Yaya Centre area, Nairobi",
    amount: "KSh 180",
    status: "Awaiting pickup",
  },
  {
    id: "CHI-2051",
    customer: "Brian Kamau",
    phone: "+254 722 456 789",
    pickup: "Maua Home & Living, Lavington",
    dropoff: "Westlands, Nairobi",
    amount: "KSh 250",
    status: "In progress",
  },
  {
    id: "CHI-2041",
    customer: "Faith Mutua",
    phone: "+254 733 567 890",
    pickup: "Urban Threads, CBD",
    dropoff: "Ngara, Nairobi",
    amount: "KSh 150",
    status: "Delivered",
  },
];
export function RiderPortal() {
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const [notice, setNotice] = useState("");
  const progress = (id: string) => {
    setDeliveries((ds) =>
      ds.map((d) =>
        d.id === id
          ? {
              ...d,
              status:
                d.status === "Awaiting pickup" ? "In progress" : "Delivered",
            }
          : d,
      ),
    );
    setNotice(`${id} delivery status updated.`);
  };
  return (
    <PortalLayout role="Rider">
      <PageHeading
        eyebrow="Rider workspace"
        title="Ready for the road?"
        description="Your assigned deliveries, pickup points and drop-off details."
        action={
          <div className="rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
            <span className="mr-2 inline-block size-2 rounded-full bg-emerald-500" />
            Available for deliveries
          </div>
        }
      />
      {notice && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {notice}
          <button onClick={() => setNotice("")}>
            <X size={16} />
          </button>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today's deliveries"
          value="8"
          change="3 remaining in this demo"
          icon={Bike}
        />
        <StatCard
          label="Completed"
          value={String(
            deliveries.filter((d) => d.status === "Delivered").length,
          )}
          change="Keep up the good work"
          icon={PackageCheck}
        />
        <StatCard
          label="Earnings today"
          value="KSh 1,460"
          change="Including completed trips"
          icon={Navigation}
        />
        <StatCard
          label="Hours online"
          value="5h 20m"
          change="Today's active time"
          icon={Clock3}
        />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_300px]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold">Assigned deliveries</h3>
              <p className="mt-1 text-xs text-slate-500">
                Work through each delivery and update its status.
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {deliveries.filter((d) => d.status !== "Delivered").length} active
            </span>
          </div>
          <div className="space-y-4">
            {deliveries.map((d) => (
              <article
                key={d.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">
                      ORDER {d.id}
                    </p>
                    <h4 className="mt-1 font-bold">{d.customer}</h4>
                  </div>
                  <StatusPill>{d.status}</StatusPill>
                </div>
                <div className="my-5 grid gap-4 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                      <StoreIcon />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Pickup
                      </p>
                      <p className="mt-1 text-sm font-medium">{d.pickup}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-orange-50 text-orange-700">
                      <MapPin size={17} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Drop-off
                      </p>
                      <p className="mt-1 text-sm font-medium">{d.dropoff}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Phone size={14} />
                    {d.phone}
                    <span className="mx-1">·</span>
                    <span className="font-semibold text-slate-700">
                      Fee {d.amount}
                    </span>
                  </div>
                  {d.status !== "Delivered" ? (
                    <button
                      onClick={() => progress(d.id)}
                      className="rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      {d.status === "Awaiting pickup"
                        ? "Confirm pickup"
                        : "Mark delivered"}
                      <Check className="ml-2 inline" size={14} />
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-700">
                      Delivery completed
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Route className="text-emerald-700" size={19} />
            <h3 className="font-bold">Delivery checklist</h3>
          </div>
          <div className="space-y-4">
            {[
              "Confirm the order ID at pickup",
              "Check the package before leaving",
              "Contact the customer on arrival",
              "Confirm delivery in the portal",
            ].map((s, i) => (
              <div key={s} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                  {i + 1}
                </span>
                <p className="text-sm text-slate-600">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-emerald-50 p-4">
            <p className="text-sm font-semibold text-emerald-900">
              Ride safely
            </p>
            <p className="mt-1 text-xs leading-5 text-emerald-800">
              Keep your phone charged, follow road rules and handle every
              package with care.
            </p>
          </div>
        </aside>
      </div>
    </PortalLayout>
  );
}
function StoreIcon() {
  return <Bike size={17} />;
}
