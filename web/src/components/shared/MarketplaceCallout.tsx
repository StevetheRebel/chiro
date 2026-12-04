import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";

type MarketplaceCalloutProps = {
  title: string;
  description: string;
  action: string;
  to: string;
  image: string;
  imageSide: "left" | "right";
};

export function MarketplaceCallout({
  title,
  description,
  action,
  to,
  image,
  imageSide,
}: MarketplaceCalloutProps) {
  const imageOnLeft = imageSide === "left";

  return (
    <article
      className={`relative isolate flex min-h-49 w-full max-w-130 items-center rounded-2xl border bg-card text-card-foreground shadow-sm lg:min-h-55 ${imageOnLeft ? "border-clay/30" : "border-forest/30"}`}
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        width={519}
        height={692}
        className={`pointer-events-none absolute bottom-0 h-[calc(100%+1.5rem)] w-[50%] object-contain object-bottom lg:h-[calc(100%+3rem)] lg:w-[42%] ${imageOnLeft ? "-left-8 -scale-x-100 lg:left-0" : "-right-5 lg:right-0"}`}
      />
      <div
        className={`relative z-10 w-[63%] px-3 py-5 sm:px-6 sm:py-7 lg:w-[59%] ${imageOnLeft ? "ml-auto" : ""}`}
      >
        <h2 className="max-w-[18ch] font-heading text-xl leading-tight font-bold sm:text-2xl xl:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-[33ch] text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <Button
          asChild
          variant="marketplace"
          size="touch"
          className="mt-3 gap-1.5 rounded-full px-2.5 text-xs sm:gap-2 sm:px-4 sm:text-sm"
        >
          <Link to={to}>
            {action}
            <ArrowRight aria-hidden="true" className="size-3.5 sm:size-4" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
