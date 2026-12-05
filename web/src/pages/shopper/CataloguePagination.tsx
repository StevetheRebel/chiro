import { Fragment, type MouseEvent } from "react";
import { useHref, useLinkClickHandler } from "react-router";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

function CataloguePageLink({
  page,
  params,
  onPageChange,
  direction,
  disabled = false,
  active = false,
}: {
  page: number;
  params: URLSearchParams;
  onPageChange: () => void;
  direction?: "previous" | "next";
  disabled?: boolean;
  active?: boolean;
}) {
  const next = new URLSearchParams(params);
  if (page === 1) next.delete("page");
  else next.set("page", String(page));
  const search = next.toString();
  const destination = { search: search ? `?${search}` : "" };
  const href = useHref(destination);
  const followLink = useLinkClickHandler<HTMLAnchorElement>(destination);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    followLink(event);
    if (event.defaultPrevented) onPageChange();
  }

  const linkProps = {
    href: disabled ? undefined : href,
    onClick: disabled ? undefined : handleClick,
    "aria-disabled": disabled || undefined,
    role: disabled ? "link" : undefined,
  };
  const edgeClasses =
    "h-11 min-w-11 aria-disabled:pointer-events-none aria-disabled:opacity-50";

  if (direction === "previous")
    return <PaginationPrevious {...linkProps} className={edgeClasses} />;
  if (direction === "next")
    return <PaginationNext {...linkProps} className={edgeClasses} />;
  return (
    <PaginationLink
      {...linkProps}
      aria-label={`Page ${page}`}
      isActive={active}
      size="touch-icon"
    >
      {page}
    </PaginationLink>
  );
}

export function CataloguePagination({
  currentPage,
  totalPages,
  params,
  onPageChange,
  label = "Product pages",
}: {
  currentPage: number;
  totalPages: number;
  params: URLSearchParams;
  onPageChange: () => void;
  label?: string;
}) {
  const pageNumbers =
    totalPages <= 5
      ? Array.from({ length: totalPages }, (_, index) => index + 1)
      : [
          ...new Set([
            1,
            currentPage - 1,
            currentPage,
            currentPage + 1,
            totalPages,
          ]),
        ]
          .filter((page) => page >= 1 && page <= totalPages)
          .sort((a, b) => a - b);

  return (
    <Pagination aria-label={label} className="mt-6">
      <PaginationContent className="flex-wrap justify-center">
        <PaginationItem>
          <CataloguePageLink
            page={currentPage - 1}
            params={params}
            onPageChange={onPageChange}
            direction="previous"
            disabled={currentPage === 1}
          />
        </PaginationItem>
        {pageNumbers.map((page, index) => (
          <Fragment key={page}>
            {index > 0 && page - pageNumbers[index - 1] > 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <CataloguePageLink
                page={page}
                params={params}
                onPageChange={onPageChange}
                active={page === currentPage}
              />
            </PaginationItem>
          </Fragment>
        ))}
        <PaginationItem>
          <CataloguePageLink
            page={currentPage + 1}
            params={params}
            onPageChange={onPageChange}
            direction="next"
            disabled={currentPage === totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
