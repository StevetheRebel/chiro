import { LogOut, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router";
import { signOut, useSession } from "@/features/auth/session";
import { Button } from "@/components/ui/button";

export function AccountNavigation() {
  const session = useSession();
  const { pathname, search } = useLocation();
  const destination =
    "/sign-in?returnTo=" + encodeURIComponent(pathname + search);
  if (!session)
    return (
      <Link
        to={destination}
        aria-label="Sign in"
        className="inline-flex min-h-11 items-center gap-1 text-sm hover:underline"
      >
        <span className="hidden sm:inline">Sign in</span>{" "}
        <UserRound aria-hidden="true" className="size-4" />
      </Link>
    );
  return (
    <>
      <Link
        to="/account"
        aria-label="My account"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md px-1 text-sm hover:underline"
      >
        <UserRound aria-hidden="true" className="size-4" />
        <span className="hidden sm:inline">My account</span>
      </Link>
      <Button
        type="button"
        variant="ghost"
        size="touch"
        onClick={signOut}
        className="px-2 text-inherit"
        aria-label={"Sign out " + session.user.name}
      >
        <LogOut aria-hidden="true" className="size-4" />{" "}
        <span className="hidden sm:inline">Sign out</span>
      </Button>
    </>
  );
}
