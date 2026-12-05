import { ChevronLeft, ChevronRight, Star, UserRound } from "lucide-react";
import { useRef, useState } from "react";
import { ProductPhoto } from "@/components/shared/ProductPhoto";
import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type SampleProduct } from "@/features/shopper/products";
import { sampleReviews } from "@/features/shopper/reviews";

const reviewsPerPage = 5;
const starLevels = [5, 4, 3, 2, 1] as const;
const starPositions = [1, 2, 3, 4, 5];
const dateFormat = new Intl.DateTimeFormat("en-KE", {
  dateStyle: "long",
  timeZone: "UTC",
});

function Stars({ score, decorative = false }: { score: number; decorative?: boolean }) {
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : score + " out of 5 stars"}
      aria-hidden={decorative || undefined}
      className="inline-flex gap-0.5"
    >
      {starPositions.map((position) => (
        <span key={position} aria-hidden="true" className="relative size-4 shrink-0">
          <Star className="size-full fill-muted text-muted-foreground/50" />
          <span
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: Math.max(0, Math.min(1, score - position + 1)) * 100 + "%" }}
          >
            <Star className="size-4 fill-amber-500 text-amber-600 dark:text-amber-400" />
          </span>
        </span>
      ))}
    </span>
  );
}

export function ProductReviews({ product }: { product: SampleProduct }) {
  const [content, setContent] = useState<"all" | "written" | "photos">("all");
  const [latest, setLatest] = useState(false);
  const [stars, setStars] = useState("all");
  const [page, setPage] = useState(1);
  const reviewList = useRef<HTMLUListElement>(null);
  const reviews = sampleReviews[product.id] ?? [];
  const { rating } = product;
  const filters = [
    { value: "all", label: "All reviews (" + reviews.length + ")" },
    { value: "written", label: "With text" },
    { value: "photos", label: "With photos" },
  ] as const;

  const results = reviews.filter((review) =>
    (stars === "all" || review.stars === Number(stars)) &&
    (content !== "written" || Boolean(review.body)) &&
    (content !== "photos" || Boolean(review.photo)),
  );
  if (latest) results.sort((a, b) => b.date.localeCompare(a.date));

  const pageCount = Math.ceil(results.length / reviewsPerPage);
  const firstIndex = (page - 1) * reviewsPerPage;
  const visibleReviews = results.slice(firstIndex, firstIndex + reviewsPerPage);

  function goToPage(next: number) {
    setPage(next);
    reviewList.current?.focus({ preventScroll: true });
    reviewList.current?.scrollIntoView({ block: "start" });
  }

  if (!rating) return <p className="py-4 text-muted-foreground">No reviews yet.</p>;

  return (
    <section aria-label="Customer reviews">
      <div className="grid gap-5 rounded-lg bg-background p-4 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-6">
        <div className="space-y-1.5 sm:pr-6">
          <p className="flex items-baseline gap-2 leading-none">
            <strong className="font-heading text-5xl font-bold tracking-tight text-primary">{rating.score.toFixed(1)}</strong>
            <span className="text-lg text-muted-foreground"><span aria-hidden="true">/</span><span className="sr-only">out of</span> 5</span>
          </p>
          <Stars score={rating.score} decorative />
          <p className="text-sm text-muted-foreground">{rating.count} {rating.count === 1 ? "rating" : "ratings"}</p>
        </div>
        {reviews.length > 0 && (
          <ul aria-label="Ratings by star" className="space-y-2.5 sm:border-l sm:pl-6">
            {starLevels.map((level) => {
              const count = reviews.filter((review) => review.stars === level).length;
              return (
                <li key={level} className="grid grid-cols-[auto_1fr_2ch] items-center gap-3 text-sm">
                  <span className="sr-only">{level} {level === 1 ? "star" : "stars"}</span>
                  <Stars score={level} decorative />
                  <span aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-primary" style={{ width: (count / reviews.length) * 100 + "%" }} />
                  </span>
                  <span className="text-right tabular-nums text-muted-foreground">{count}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {reviews.length > 0 ? (
        <>
          <div className="flex flex-wrap items-center gap-2 border-b py-3" role="group" aria-label="Review filters">
            {filters.map((filter) => (
              <Button key={filter.value} type="button" size="touch" variant={content === filter.value ? "secondary" : "ghost"} aria-pressed={content === filter.value} onClick={() => { setContent(filter.value); setPage(1); }}>
                {filter.label}
              </Button>
            ))}
            <Button type="button" size="touch" variant={latest ? "secondary" : "ghost"} aria-pressed={latest} onClick={() => { setLatest((current) => !current); setPage(1); }}>Latest</Button>
            <Select value={stars} onValueChange={(value) => { setStars(value); setPage(1); }}>
              <SelectTrigger aria-label="Filter by stars" className="h-11 sm:ml-auto"><SelectValue /></SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value="all">All stars</SelectItem>
                {starLevels.map((level) => <SelectItem key={level} value={String(level)}>{level} {level === 1 ? "star" : "stars"}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <p className="sr-only" role="status">{results.length} matching {results.length === 1 ? "review" : "reviews"}{pageCount > 1 && `, page ${page} of ${pageCount}`}</p>
          {results.length === 0 ? (
            <p className="py-5 text-sm text-muted-foreground">No reviews match these filters.</p>
          ) : (
            <ul ref={reviewList} tabIndex={-1} aria-label="Reviews" className="scroll-mt-24 divide-y">
              {visibleReviews.map((review) => (
                <li key={review.id} className="flex gap-3 py-4 sm:px-2">
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
                    <UserRound className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div>
                        <p className="font-semibold">{review.reviewer}</p>
                        <p className="text-xs text-muted-foreground">
                          <time dateTime={review.date}>{dateFormat.format(new Date(review.date))}</time>
                          {review.size && <span> · {review.size}</span>}
                        </p>
                      </div>
                      <Stars score={review.stars} />
                    </div>
                    {review.body && <p className="mt-2 max-w-prose text-sm leading-relaxed">{review.body}</p>}
                    {review.photo && <ProductPhoto image={review.photo.image} label={review.photo.label} className="mt-3 aspect-square w-20 rounded-md border sm:w-24" />}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {pageCount > 1 && (
            <Pagination aria-label="Review pages" className="border-t pt-3">
              <PaginationContent className="gap-2">
                <PaginationItem>
                  <Button type="button" variant="outline" size="touch" aria-label="Previous review page" disabled={page === 1} onClick={() => goToPage(page - 1)}>
                    <ChevronLeft aria-hidden="true" className="size-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </Button>
                </PaginationItem>
                <PaginationItem className="px-2 text-sm tabular-nums text-muted-foreground">
                  <span aria-current="page">Page {page} of {pageCount}</span>
                </PaginationItem>
                <PaginationItem>
                  <Button type="button" variant="outline" size="touch" aria-label="Next review page" disabled={page === pageCount} onClick={() => goToPage(page + 1)}>
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      ) : (
        <p className="py-4 text-sm text-muted-foreground">Detailed reviews are unavailable for this sample product.</p>
      )}
    </section>
  );
}
