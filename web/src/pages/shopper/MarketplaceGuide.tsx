import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const introAnchor = "chiro-intro-title";
const guideAnchors = {
  delivery: "nearby-shopping",
  community: "why-community-first",
  questions: "chiro-questions",
};

function getGuideAnchor() {
  return Object.values(guideAnchors).find(
    (id) => window.location.hash === `#${id}`,
  );
}

export function MarketplaceGuide() {
  const [{ expanded, anchor }, setDisclosure] = useState(() => {
    const linkedDetails = getGuideAnchor();
    return {
      expanded: Boolean(linkedDetails),
      anchor:
        linkedDetails ??
        (window.location.hash === `#${introAnchor}` ? introAnchor : undefined),
    };
  });

  useEffect(() => {
    function revealLinkedSection() {
      const anchor = getGuideAnchor();
      if (anchor) setDisclosure({ expanded: true, anchor });
    }

    window.addEventListener("hashchange", revealLinkedSection);
    return () => window.removeEventListener("hashchange", revealLinkedSection);
  }, []);

  useEffect(() => {
    if (!anchor) return;
    const heading = document.getElementById(anchor);
    heading?.scrollIntoView();
    heading?.focus({ preventScroll: true });
  }, [anchor]);

  function toggleDetails() {
    if (expanded && getGuideAnchor()) {
      const { pathname, search } = window.location;
      window.history.replaceState(
        window.history.state,
        "",
        `${pathname}${search}`,
      );
    }
    setDisclosure({ expanded: !expanded, anchor: undefined });
  }

  return (
    <section
      aria-labelledby={introAnchor}
      className="mt-12 grid gap-4 border-t pt-8 leading-relaxed text-muted-foreground sm:mt-16 sm:gap-5 sm:pt-10 xl:gap-10"
    >
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_24rem] xl:items-center xl:gap-12">
        <div className="max-w-[68ch] space-y-3">
          <h2
            id={introAnchor}
            tabIndex={-1}
            className="scroll-mt-36 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Chiro is your neighbourhood market
          </h2>
          <p>
            Chiro means “market” in Luo. We’re building an online marketplace
            for Kenyan neighbourhoods where you can find things to buy, find
            someone who offers a service, or get help with an errand. You might
            come to Chiro looking for fresh vegetables, a shop that sells a
            phone charger, a laundry service, or someone nearby who can collect
            a parcel for you.
          </p>
          <p
            className={
              expanded
                ? undefined
                : "mask-[linear-gradient(to_bottom,black_36%,transparent)] xl:mask-none"
            }
          >
            We started with a familiar problem. You can live a few streets away
            from someone who sells exactly what you need and still have no easy
            way to find them online. A shopkeeper may have regulars who know the
            shop well, while newer residents have no way to tell what it stocks.
            Chiro gives those businesses a place to show what they offer and
            gives shoppers a place to look close to home.
          </p>
        </div>
        <img
          src="/chiro-mark.svg"
          alt=""
          width="74"
          height="72"
          loading="lazy"
          className="hidden h-auto w-full rounded-2xl xl:block dark:bg-market-paper"
        />
      </div>

      <Button
        type="button"
        variant="outline"
        size="touch"
        className="justify-self-center text-foreground xl:hidden"
        aria-expanded={expanded}
        aria-controls="chiro-marketplace-details"
        onClick={toggleDetails}
      >
        {expanded ? "Read less" : "Read more"}
      </Button>

      <div
        id="chiro-marketplace-details"
        className={`space-y-8 sm:space-y-10 ${expanded ? "" : "hidden xl:block"}`}
      >
        <div className="grid gap-7 border-t pt-7 lg:grid-cols-2 lg:gap-12">
          <section className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-foreground">
              Shop for everyday goods
            </h3>
            <p>
              The marketplace is meant for the mix of goods people buy around
              their neighbourhood. Browse by category or search for an item.
              When comparing listings, check the seller, price, availability and
              the unit you’re buying, such as a kilogram, a bottle or a single
              item.
            </p>
            <ul className="list-disc space-y-2 pl-5 marker:text-foreground">
              <li>
                <strong className="text-foreground">Groceries and food.</strong>{" "}
                Fruit, vegetables, pantry staples, bread and prepared food.
              </li>
              <li>
                <strong className="text-foreground">Water and drinks.</strong>{" "}
                Drinking water, refills and beverages from local suppliers.
              </li>
              <li>
                <strong className="text-foreground">Home and hardware.</strong>{" "}
                Cleaning supplies, kitchen essentials, tools and fittings.
              </li>
              <li>
                <strong className="text-foreground">
                  Electronics and appliances.
                </strong>{" "}
                Chargers, cables, phone accessories and small appliances.
              </li>
              <li>
                <strong className="text-foreground">
                  Personal, school and office essentials.
                </strong>{" "}
                Clothing, toiletries, stationery and school supplies.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-foreground">
              Find local services and errand help
            </h3>
            <p>
              Use <strong className="text-foreground">Find services</strong>{" "}
              when you’re looking for someone with a specific skill or business,
              such as a phone repair technician, a laundry or a tailor. The aim
              is to help you see who works in your area and what they do. For
              jobs like repairing a device, the provider may need to assess the
              work before giving a price or a completion date.
            </p>
            <p>
              Use <strong className="text-foreground">Hire a tasker</strong>{" "}
              when what you need is an extra pair of hands for a specific
              errand. That could mean shopping from a list, picking up a parcel,
              or collecting a prepared order from a shop and bringing it to your
              door. For a pickup or delivery, a clear location, landmark and
              handover instructions help the tasker complete the job.
            </p>
          </section>
        </div>

        <div className="grid gap-7 border-t pt-7 lg:grid-cols-2 lg:gap-12">
          <section className="space-y-3">
            <h3
              id={guideAnchors.delivery}
              tabIndex={-1}
              className="scroll-mt-36 font-heading text-xl font-bold text-foreground"
            >
              How nearby shopping is meant to work
            </h3>
            <p>
              Start with the area where you live, work or usually run errands.
              Chiro’s starting point for nearby results is roughly three
              kilometres around your chosen location. You can widen the search
              when you want more options. The browsing area helps you find
              sellers. The address you give for an order tells the tasker where
              to take it, and delivery depends on the shop and that destination.
            </p>
            <ol className="list-decimal space-y-2.5 pl-5 marker:font-semibold marker:text-foreground">
              <li>
                <strong className="text-foreground">Build your basket.</strong>{" "}
                Review items, quantities and prices by shop. The planned
                checkout lets you order goods from several vendors together.
              </li>
              <li>
                <strong className="text-foreground">
                  Confirm how you’ll receive it.
                </strong>{" "}
                Check the drop-off details for delivery, or collect your items
                where a shop offers pickup.
              </li>
              <li>
                <strong className="text-foreground">
                  Follow each shop’s progress.
                </strong>{" "}
                Each vendor prepares their part of the order. For delivery, a
                tasker collects the prepared items and updates their progress
                from pickup to drop-off.
              </li>
            </ol>
          </section>

          <section className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-foreground">
              How local businesses can take part
            </h3>
            <p>
              Chiro is for people who already sell or provide a service in their
              community, including farmers, small traders, artisans, shop owners
              and independent service providers. The vendor application asks for
              the business name, where it operates and what it plans to offer so
              the Chiro team can review it.
            </p>
            <p>
              Once approved, product sellers can publish listings and manage
              their own prices and stock. They prepare the items ordered from
              their shop and mark them ready for pickup. We also plan to give
              sellers a monthly view of which products sold, so they can make
              better decisions about what to restock or produce next.
            </p>
          </section>
        </div>

        <section className="space-y-3 border-t pt-7">
          <h3
            id={guideAnchors.community}
            tabIndex={-1}
            className="scroll-mt-36 font-heading text-xl font-bold text-foreground"
          >
            Why we put community first
          </h3>
          <div className="max-w-[78ch] space-y-3">
            <p>
              For Chiro, working towards economic equality means widening access
              to customers and to paid work. A small business should have a way
              to be found online even if it has no website of its own. A
              resident should be able to see local options when deciding where
              to spend. When a shopper buys from a nearby produce seller or pays
              a local technician for a repair, that sale goes to someone doing
              business in the neighbourhood.
            </p>
            <p>
              Young people are part of that plan. A tasker who knows the area
              can help a shop get its products to customers or save a neighbour
              a trip they can’t make themselves. We want those everyday jobs to
              become paid opportunities that young people can take up close to
              home. A single order can connect a shopper who needs groceries, a
              shopkeeper who prepares them and a young tasker who earns by
              delivering them.
            </p>
          </div>
        </section>

        <section className="space-y-4 border-t pt-7">
          <h3
            id={guideAnchors.questions}
            tabIndex={-1}
            className="scroll-mt-36 font-heading text-xl font-bold text-foreground"
          >
            Common questions about Chiro
          </h3>
          <dl className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-foreground">
                Do I have to share my device location?
              </dt>
              <dd className="mt-1">
                The location flow is planned with a manual option. Device
                location can suggest an area, and you’ll be able to check or
                change it before browsing.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">
                Will everything in my order arrive together?
              </dt>
              <dd className="mt-1">
                Items from different shops may arrive separately. Each shop has
                its own preparation time, and pickup distance can affect when
                that part of your order arrives.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">
                Do I need a shop website to apply as a vendor?
              </dt>
              <dd className="mt-1">
                Chiro is intended to give local businesses a place to list what
                they offer. What matters for the application is what you sell or
                do and where your business operates.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">
                What can I use on Chiro today?
              </dt>
              <dd className="mt-1">
                You can browse sample product listings in this preview. Nearby
                search, checkout and tracking, service discovery, tasker
                requests and vendor applications are still in development.
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
  );
}
