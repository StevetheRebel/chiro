import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import {
  authenticate,
  safeReturnPath,
  signOut,
  useSession,
} from "@/features/auth/session";

const inputClass =
  "min-h-12 w-full rounded-lg border border-input bg-card py-3 pr-3 pl-11 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function AuthPage({ mode }: { mode: "login" | "register" }) {
  const registering = mode === "register";
  const session = useSession();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const returnTo = safeReturnPath(params.get("returnTo"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (
      registering &&
      (!name.trim() ||
        password !== confirm ||
        new TextEncoder().encode(password).length > 72)
    ) {
      setError(
        !name.trim()
          ? "Enter your full name."
          : password !== confirm
            ? "Your passwords don’t match."
            : "Use a password of 72 bytes or fewer.",
      );
      return;
    }
    setPending(true);
    setError("");
    try {
      await authenticate(
        mode,
        registering
          ? { name: name.trim(), email: email.trim().toLowerCase(), password }
          : { email: email.trim().toLowerCase(), password },
      );
      navigate(registering && !params.has("returnTo") ? "/account" : returnTo, {
        replace: true,
      });
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "We couldn’t sign you in.",
      );
    } finally {
      setPending(false);
    }
  }

  const alternate =
    (registering ? "/sign-in" : "/sign-up") +
    "?returnTo=" +
    encodeURIComponent(returnTo);

  return (
    <main className="relative isolate min-h-dvh bg-forest text-market-paper">
      <img
        src="/home-vendor.webp"
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/95 via-forest/80 to-ink/55" />
      <div className="mx-auto grid min-h-dvh max-w-7xl gap-6 px-4 py-5 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,30rem)] lg:gap-12">
        <div className="flex flex-col justify-between lg:py-4">
          <Link
            to="/"
            aria-label="Chiro home"
            className="w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <img
              src="/chiro-logo-reversed.svg"
              alt=""
              width="160"
              height="55"
              className="h-auto w-32 sm:w-40"
            />
          </Link>
          <div className="max-w-lg py-7 lg:py-16">
            <h1 className="font-heading text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {registering
                ? "A place in your neighbourhood."
                : "Your neighbourhood is here."}
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-market-paper/90 sm:text-lg">
              {registering
                ? "Meet the people behind local shops. Find what you need and keep your community close."
                : "Come back to the shops you know, the people you meet and the things you need."}
            </p>
          </div>
          <Link
            to="/products"
            className="hidden min-h-11 w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline lg:inline-flex"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to shopping
          </Link>
        </div>

        <section
          aria-labelledby="auth-form-title"
          className="my-auto rounded-3xl border border-border bg-background px-5 py-7 text-foreground shadow-xl sm:px-9 sm:py-10 lg:min-h-176"
        >
          {session ? (
            <div className="space-y-4">
              <h2
                id="auth-form-title"
                className="font-heading text-2xl font-bold"
              >
                You’re signed in
              </h2>
              <p className="text-muted-foreground">
                Welcome, {session.user.name}.
              </p>
              <Button asChild size="touch" className="w-full">
                <Link to={returnTo}>
                  Continue <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="touch"
                className="w-full"
                onClick={signOut}
              >
                Sign out
              </Button>
            </div>
          ) : (
            <>
              {registering ? (
                <h2
                  id="auth-form-title"
                  className="font-heading text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  Create your Chiro account
                </h2>
              ) : (
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground sm:text-base">
                    Welcome back
                  </p>
                  <h2
                    id="auth-form-title"
                    className="mt-1 font-heading text-3xl font-bold tracking-tight sm:text-4xl"
                  >
                    Sign in
                  </h2>
                </div>
              )}
              {registering ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  Start with a few details about yourself.
                </p>
              ) : (
                <video
                  src="/chiro-logo-animation.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                  className="mt-2 h-36 w-full rounded-lg object-cover sm:h-40"
                />
              )}
              <form onSubmit={submit} className="mt-7 space-y-4">
                <fieldset disabled={pending} className="min-w-0 space-y-4">
                  <legend className="sr-only">
                    {registering ? "Create account details" : "Sign in details"}
                  </legend>
                  {registering && (
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="text-sm font-semibold"
                      >
                        Full name
                      </label>
                      <div className="relative mt-1.5">
                        <UserRound
                          aria-hidden="true"
                          className="absolute top-3.5 left-3.5 size-5 text-muted-foreground"
                        />
                        <input
                          id="auth-name"
                          autoComplete="name"
                          required
                          maxLength={100}
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          className={inputClass}
                          placeholder="Your name"
                        />
                      </div>
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="auth-email"
                      className="text-sm font-semibold"
                    >
                      Email address
                    </label>
                    <div className="relative mt-1.5">
                      <Mail
                        aria-hidden="true"
                        className="absolute top-3.5 left-3.5 size-5 text-muted-foreground"
                      />
                      <input
                        id="auth-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className={inputClass}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="auth-password"
                      className="text-sm font-semibold"
                    >
                      Password
                    </label>
                    <div className="relative mt-1.5">
                      <LockKeyhole
                        aria-hidden="true"
                        className="absolute top-3.5 left-3.5 size-5 text-muted-foreground"
                      />
                      <input
                        id="auth-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete={
                          registering ? "new-password" : "current-password"
                        }
                        required
                        minLength={registering ? 8 : undefined}
                        maxLength={registering ? 72 : undefined}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className={inputClass + " pr-12"}
                        placeholder={
                          registering ? "8+ characters" : "Enter your password"
                        }
                        aria-describedby={
                          registering ? "password-help" : undefined
                        }
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="touch-icon"
                        className="absolute top-0.5 right-0.5"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword((shown) => !shown)}
                      >
                        {showPassword ? (
                          <EyeOff aria-hidden="true" />
                        ) : (
                          <Eye aria-hidden="true" />
                        )}
                      </Button>
                    </div>
                    {registering && (
                      <p
                        id="password-help"
                        className="mt-1 text-xs text-muted-foreground"
                      >
                        Use at least 8 characters.
                      </p>
                    )}
                  </div>
                  {registering && (
                    <>
                      <div>
                        <label
                          htmlFor="auth-confirm"
                          className="text-sm font-semibold"
                        >
                          Confirm password
                        </label>
                        <input
                          id="auth-confirm"
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          required
                          value={confirm}
                          onChange={(event) => setConfirm(event.target.value)}
                          className={inputClass + " mt-1.5 pl-3"}
                        />
                      </div>
                    </>
                  )}
                </fieldset>
                {error && (
                  <p
                    ref={errorRef}
                    role="alert"
                    tabIndex={-1}
                    className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive focus-visible:outline-ring"
                  >
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  size="touch"
                  className="mt-2 min-h-12 w-full"
                  disabled={pending}
                  aria-busy={pending}
                >
                  {pending
                    ? registering
                      ? "Creating your account…"
                      : "Signing in…"
                    : registering
                      ? "Create account"
                      : "Sign in"}
                  {!pending && (
                    <ArrowRight aria-hidden="true" className="size-4" />
                  )}
                </Button>
              </form>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                {registering ? "Already have an account? " : "New to Chiro? "}
                <Link
                  to={alternate}
                  className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {registering ? "Sign in" : "Create account"}
                </Link>
              </p>
              <Link
                to="/products"
                className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary lg:hidden"
              >
                <ArrowLeft aria-hidden="true" className="size-4" /> Back to
                shopping
              </Link>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
