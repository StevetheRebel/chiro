import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { cataloguePath } from "@/features/browse/categories";

type CategoryBannerProps = {
  category: string;
  title: string;
  description: string;
  action: string;
  tone: "clay" | "forest";
  image: { src: string; size: number };
};

export function CategoryBanner({
  category,
  title,
  description,
  action,
  tone,
  image,
}: CategoryBannerProps) {
  return (
    <div
      className={`lift-on-hover relative w-full isolate flex min-h-46 items-center rounded-xl px-4 py-4 text-market-paper shadow-sm sm:min-h-50 sm:px-6 lg:min-h-56 lg:px-8 xl:max-w-120 ${tone === "clay" ? "bg-clay" : "bg-forest"}`}
    >
      <div className="relative z-10 w-[60%] md:w-[65%]">
        <h2 className="max-w-[16ch] font-heading text-xl leading-[1.1] font-bold sm:text-2xl lg:max-w-[12ch] lg:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-[29ch] text-xs leading-relaxed text-market-paper/95 sm:text-sm">
          {description}
        </p>
        <Button
          asChild
          variant="marketplace"
          size="touch"
          className="mt-3 rounded-full px-3 focus-visible:ring-market-paper/60 sm:px-4"
        >
          <Link to={cataloguePath("/products", category)}>
            {action}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
      <img
        src={image.src}
        alt=""
        width={image.size}
        height={image.size}
        loading="lazy"
        className="pointer-events-none absolute -right-5 bottom-5 h-[calc(100%+1.5rem)] w-[55%] object-contain object-bottom-right sm:w-[60%] sm:-right-8 sm:bottom-14 sm:h-[calc(100%+3.5rem)] lg:bottom-8 lg:h-[calc(100%+2.5rem)] lg:-right-7 lg:w-[50%]"
      />
    </div>
  );
}
