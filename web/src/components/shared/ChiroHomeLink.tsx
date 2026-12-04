import { Link } from "react-router";

export function ChiroHomeLink({ className = "w-29" }: { className?: string }) {
  return (
    <Link
      className={`inline-flex min-h-11 shrink-0 items-center ${className}`}
      to="/"
      aria-label="Chiro home"
    >
      <img
        src="/chiro-logo.svg"
        className="h-auto w-full dark:hidden"
        alt=""
        width="116"
        height="40"
      />
      <img
        src="/chiro-logo-reversed.svg"
        className="hidden h-auto w-full dark:block"
        alt=""
        width="116"
        height="40"
      />
    </Link>
  );
}
