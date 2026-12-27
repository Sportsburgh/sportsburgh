import { Link } from "@tanstack/react-router";
import { Pin } from "lucide-react";
import { useEffect, useState } from "react";
import type { Mark } from "@/data/clubs";
import { cn } from "@/lib/cn";
import { usePins } from "@/lib/pins";
import { useOwnerDevice } from "@/lib/paywall";
import { liveStamp, useLiveDesk } from "./live";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#FFB612" />
      <circle cx="24" cy="24" r="19.25" fill="none" stroke="#070708" strokeWidth="1.35" />
      <path
        d="M7.2 19 A17.5 17.5 0 0 1 40.8 19"
        fill="none"
        stroke="#070708"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
      <path
        d="M13 10.4v8.2M18 7.6v10.9M24 6.5v12.1M30 7.6v10.9M35 10.4v8.2"
        fill="none"
        stroke="#070708"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <rect x="7" y="18.35" width="34" height="2.3" rx="0.6" fill="#070708" />
      <text
        x="24"
        y="36.6"
        textAnchor="middle"
        fill="#070708"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="12"
        fontWeight="700"
      >
        $
      </text>
    </svg>
  );
}

export function Masthead() {
  const desk = useLiveDesk();
  const owner = useOwnerDevice();
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg pt-[env(safe-area-inset-top,0px)]">
      <div className="h-1 bg-gold" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Sportsburgh desk">
          <LogoMark className="size-11 shrink-0" />
          <span className="min-w-0">
            <span className="block font-display text-xl leading-none font-semibold tracking-tight">
              Sportsburgh
            </span>
            <span className="mt-1 flex items-center gap-1.5 truncate text-sm text-muted">
              <span
                className={`size-1.5 shrink-0 rounded-full ${
                  desk?.stale || desk?.error
                    ? "bg-loss"
                    : `bg-gold ${desk?.clubs.some((club) => club.state === "in") ? "animate-pulse" : ""}`
                }`}
                aria-hidden
              />
              <span className="tabular-nums">
                {desk ? liveStamp(desk.at, Boolean(desk.stale || desk.error)) : "Live"}
              </span>
            </span>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          {owner.ready && owner.active ? (
            <span className="rounded-full border border-gold/40 px-2 py-1 text-xs font-medium text-gold">
              Owner
            </span>
          ) : null}
          <Link
            to="/edge"
            search={{ sheet: "Markets" }}
            className="inline-flex h-11 shrink-0 items-center rounded-full border border-gold px-4 text-sm font-semibold text-gold"
          >
            Ticket
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] text-sm text-muted">
        <p className="font-display text-base font-semibold text-fg">Sportsburgh</p>
        <p>
          A Pittsburgh sports site for the Steelers, Penguins, Pirates, Pitt Panthers, and Riverhounds.
        </p>
        <p className="text-subtle">Fan site. Not affiliated with the clubs or the leagues.</p>
      </div>
    </footer>
  );
}

const markClass: Record<Mark, string> = {
  W: "bg-win text-ink",
  L: "bg-loss text-ink",
  T: "bg-draw text-ink",
  O: "bg-draw text-ink",
};

export function FormStrip({ marks }: { marks: Mark[] }) {
  return (
    <ol className="flex gap-1.5" aria-label="Recent results, oldest first">
      {marks.map((mark, index) => (
        <li
          key={`${mark}-${index}`}
          className={cn(
            "grid size-7 place-items-center rounded-full font-mono text-xs",
            markClass[mark],
          )}
        >
          {mark}
        </li>
      ))}
    </ol>
  );
}

export function PinButton({ slug, name }: { slug: string; name: string }) {
  const slugs = usePins((state) => state.slugs);
  const toggle = usePins((state) => state.toggle);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(usePins.persist.hasHydrated());
    return usePins.persist.onFinishHydration(() => setReady(true));
  }, []);

  const pinned = ready && slugs.includes(slug);

  return (
    <button
      type="button"
      aria-pressed={pinned}
      aria-label={pinned ? `Unpin ${name}` : `Pin ${name}`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(slug);
      }}
      className={cn(
        "grid size-11 place-items-center rounded-control border border-line text-muted transition-colors duration-150",
        pinned && "border-gold text-gold",
      )}
    >
      <Pin className="size-4" strokeWidth={1.75} fill={pinned ? "currentColor" : "none"} />
    </button>
  );
}

export function useHydratedPins() {
  const slugs = usePins((state) => state.slugs);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(usePins.persist.hasHydrated());
    return usePins.persist.onFinishHydration(() => setReady(true));
  }, []);

  return ready ? slugs : [];
}
