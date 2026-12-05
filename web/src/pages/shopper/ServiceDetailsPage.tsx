import { useEffect, useRef } from "react";
import { Link, useLocation, useParams } from "react-router";
import { ArrowLeft, Check, MapPin, Star, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ServiceIllustration,
  ServicePrice,
} from "@/components/shared/ServicePresentation";
import { WishlistButton } from "@/components/shared/WishlistButton";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { browseCategories, cataloguePath } from "@/features/browse/categories";
import {
  findService,
  sampleServices,
  serviceModes,
} from "@/features/shopper/services";

export default function ServiceDetailsPage() {
  const { serviceId } = useParams();
  const { state } = useLocation();
  const service = findService(serviceId);
  const heading = useRef<HTMLHeadingElement>(null);
  const search =
    typeof state?.catalogueSearch === "string"
      ? new URLSearchParams(state.catalogueSearch).toString()
      : "";
  const back = "/services" + (search ? "?" + search : "");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [serviceId]);
  if (!service)
    return (
      <section className="py-10 text-center">
        <h1 className="font-heading text-3xl font-bold">Service not found</h1>
        <p className="mt-3 text-muted-foreground">
          This service may no longer be available. Explore other providers in
          your neighbourhood.
        </p>
        <Button asChild size="touch" className="mt-5">
          <Link to="/services">Browse services</Link>
        </Button>
      </section>
    );
  const category = browseCategories["/services"].find(
    ({ slug }) => slug === service.category,
  );
  const related = sampleServices
    .filter(
      (item) => item.category === service.category && item.id !== service.id,
    )
    .slice(0, 3);
  return (
    <>
      <Button asChild variant="ghost" size="touch" className="mb-4">
        <Link to={back}>
          <ArrowLeft aria-hidden="true" /> Back to services
        </Link>
      </Button>
      <nav
        aria-label="Service breadcrumb"
        className="mb-5 text-sm text-muted-foreground"
      >
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link to="/services" className="hover:underline">
              Services
            </Link>
          </li>
          {category && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to={cataloguePath("/services", category.slug)}
                  className="hover:underline"
                >
                  {category.label}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <p className="mb-5 rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
        Sample service and provider information. Prices are indicative; requests
        can be prepared and reviewed but not sent in this preview.
      </p>
      <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-8">
        <div className="space-y-5">
          <ServiceIllustration
            category={service.category}
            className="rounded-xl border [&>svg]:size-28"
          />
          <section className="rounded-xl border bg-card p-5">
            <h2 className="font-heading text-xl font-bold">
              Meet your provider
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                <UserRound aria-hidden="true" className="size-7" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold">{service.provider.ownerName}</p>
                <p className="text-sm text-muted-foreground">
                  {service.provider.businessName}
                </p>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {service.provider.locality}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Speak with the person providing the service to confirm your
              requirements, the final quote and a suitable appointment.
            </p>
          </section>
        </div>
        <section
          aria-labelledby="service-title"
          className="rounded-xl border bg-card p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <h1
              id="service-title"
              ref={heading}
              tabIndex={-1}
              className="min-w-0 flex-1 font-heading text-3xl font-bold tracking-tight wrap-anywhere outline-none sm:text-4xl"
            >
              {service.name}
            </h1>
            <WishlistButton item={service} kind="service" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {service.provider.businessName}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-sm">
            <Star
              aria-hidden="true"
              className="size-4 fill-amber-500 text-amber-500"
            />
            <span className="font-semibold">
              {service.rating.score.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              / 5 · {service.rating.count} sample reviews
            </span>
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>
          <div className="mt-5 border-y py-4">
            <ServicePrice service={service} />
            <p className="mt-2 text-xs text-muted-foreground">
              Confirm the full scope, materials and transport charges before
              agreeing to the work.
            </p>
          </div>
          <h2 className="mt-5 font-heading text-lg font-bold">
            What the service covers
          </h2>
          <ul className="mt-3 space-y-2">
            {service.included.map((item) => (
              <li key={item} className="flex gap-2 text-sm">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-5 font-heading text-lg font-bold">
            Service options
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {serviceModes
              .filter(({ value }) => service.modes.includes(value))
              .map(({ value, label }) => (
                <span
                  key={value}
                  className="rounded-md bg-secondary px-3 py-2 text-xs text-secondary-foreground"
                >
                  {label}
                </span>
              ))}
          </div>
          <Button asChild size="touch" className="mt-6 w-full">
            <Link
              to={"/services/" + encodeURIComponent(service.id) + "/book"}
              state={{ catalogueSearch: search }}
            >
              Request a quote
            </Link>
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Describe the work and attach photos. Agree the provider's written
            quote, then accept and pay to confirm your booking.
          </p>
        </section>
      </div>
      <section className="mt-8 rounded-xl border bg-card p-5 sm:p-6">
        <h2 className="font-heading text-xl font-bold">
          How booking will work
        </h2>
        <ol className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <li>
            <p className="font-semibold">1. Share what you need</p>
            <p className="mt-1 text-muted-foreground">
              Describe the work and your preferred date, time window and service
              location.
            </p>
          </li>
          <li>
            <p className="font-semibold">2. Discuss and review a quote</p>
            <p className="mt-1 text-muted-foreground">
              Ask questions in your request conversation. The provider sends an
              itemised quote covering the work, final price and appointment,
              including agreements made by phone.
            </p>
          </li>
          <li>
            <p className="font-semibold">3. Accept, pay and book</p>
            <p className="mt-1 text-muted-foreground">
              Accept the exact quote and pay through Chiro to confirm. Changed
              scope or pricing requires a revised quote and fresh acceptance.
            </p>
          </li>
        </ol>
      </section>
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 font-heading text-2xl font-bold">
            Explore similar services
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <ServiceCard service={item} catalogueSearch={search} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
