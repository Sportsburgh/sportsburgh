import { useEffect, useState } from "react";
import { getRouteApi, Link, useNavigate } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import {
  cardGames,
  characterById,
  contracts,
  EDGE_BLURB,
  EDGE_PRICE,
  gameLines,
  liveFeeds,
  paypalCheckoutUrl,
  seasonPlayers,
  ticketSheets,
  type CardGame,
  type Contract,
  type EdgeCharacter,
  type FantasyPlayer,
  type TicketSheet,
} from "@/data/edge";
import { cn } from "@/lib/cn";
import { useEdge } from "@/lib/edge";
import {
  canUseStoreKit,
  fetchTicketProduct,
  hasTicketEntitlement,
  listenForTicketEntitlements,
  purchaseTicket,
  restoreTicketPurchases,
  type StoreProduct,
} from "@/lib/iap";
import { isNativeIos } from "@/lib/native";
import { usePaywallAccess } from "@/lib/paywall";
import { isTicketUnlocked } from "@/lib/ticket-access";
import { useLiveDesk } from "./live";

const edgeRoute = getRouteApi("/edge");

export function EdgeView() {
  const active = useEdge((state) => state.active);
  const subscribe = useEdge((state) => state.subscribe);
  const cancel = useEdge((state) => state.cancel);
  const search = edgeRoute.useSearch();
  const navigate = useNavigate();
  const nativeIos = isNativeIos();
  const [iapEntitled, setIapEntitled] = useState(false);
  const [iapReady, setIapReady] = useState(!nativeIos);
  const paid = nativeIos ? iapEntitled : active;
  const access = usePaywallAccess(paid);

  useEffect(() => {
    if (nativeIos || search.paypal !== "return") return;
    subscribe();
    void navigate({
      to: "/edge",
      search: { sheet: search.sheet, player: search.player },
      replace: true,
    });
  }, [nativeIos, navigate, search.paypal, search.player, search.sheet, subscribe]);

  useEffect(() => {
    if (!nativeIos) return;
    let cancelled = false;
    let stop: (() => void) | undefined;

    void (async () => {
      try {
        const entitled = await hasTicketEntitlement();
        if (cancelled) return;
        setIapEntitled(entitled);
        if (entitled) subscribe();
        else cancel();
        const handle = await listenForTicketEntitlements((next) => {
          setIapEntitled(next);
          if (next) subscribe();
          else cancel();
        });
        stop = () => {
          void handle?.remove();
        };
      } catch {
        if (!cancelled) setIapEntitled(false);
      } finally {
        if (!cancelled) setIapReady(true);
      }
    })();

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [cancel, nativeIos, subscribe]);

  if (!access.ready || !iapReady) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6">
        <p className="text-sm text-gold">Ticket</p>
      </div>
    );
  }

  const unlocked = isTicketUnlocked({ paid, ownerBypass: access.active });
  return unlocked ? (
    <Desk owner={access.active && !paid} nativeIos={nativeIos} />
  ) : (
    <Paywall nativeIos={nativeIos} />
  );
}

function Paywall({ nativeIos }: { nativeIos: boolean }) {
  return nativeIos ? <IosPaywall /> : <WebPaywall />;
}

function TicketOffer({ price, suffix }: { price: string; suffix: string }) {
  return (
    <>
      <section className="rounded-card border border-line border-t-2 border-t-gold bg-surface p-5">
        <div className="flex items-center gap-2 text-gold">
          <Lock className="size-4" strokeWidth={1.75} />
          <p className="text-sm">Ticket</p>
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Your Pittsburgh ticket</h1>
        <p className="mt-3 text-base text-muted">{EDGE_BLURB}</p>
        <p className="mt-5 font-display text-4xl font-semibold tabular-nums tracking-tight text-gold">
          {price}
          <span className="ml-2 text-base font-medium text-muted">{suffix}</span>
        </p>
      </section>

      <ul className="grid gap-3">
        <Feature index="01" title="Markets" body="Published figures to compare with a prediction app. No contract is bought." />
        <Feature index="02" title="Game card" body="Facts to take into a sportsbook. No spread is invented." />
        <Feature index="04" title="Live feeds" body="Official free scoreboards and play-by-play. No pirate stream, and no bet is placed." />
      </ul>
    </>
  );
}

function WebPaywall() {
  const [href, setHref] = useState("");

  useEffect(() => {
    const origin = window.location.origin;
    setHref(paypalCheckoutUrl(`${origin}/edge?paypal=return`, `${origin}/edge`));
  }, []);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6">
      <TicketOffer price={EDGE_PRICE} suffix="USD" />
      <a
        href={href || undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!href}
        onClick={(event) => {
          if (!href) {
            event.preventDefault();
            return;
          }
          const opened = window.open(href, "_blank", "noopener,noreferrer");
          if (opened) event.preventDefault();
        }}
        className="inline-flex h-12 items-center justify-center rounded-control bg-gold px-4 text-base font-semibold text-ink"
      >
        Pay {EDGE_PRICE} with PayPal
      </a>
      <p className="text-sm text-subtle">
        Opens PayPal in a new tab for a $4.99 USD payment. Ticket unlocks in the tab PayPal sends you back to.
      </p>
    </div>
  );
}

function IosPaywall() {
  const subscribe = useEdge((state) => state.subscribe);
  const [product, setProduct] = useState<StoreProduct | null>(null);
  const [busy, setBusy] = useState<"buy" | "restore" | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!canUseStoreKit()) {
      setMessage("In-App Purchase is unavailable on this build.");
      return;
    }
    void fetchTicketProduct()
      .then((next) => {
        setProduct(next);
        if (!next) setMessage("Ticket is not available from the App Store yet.");
      })
      .catch(() => {
        setMessage("Could not load the App Store price. Try again in a moment.");
      });
  }, []);

  const price = product?.displayPrice ?? EDGE_PRICE;
  const title = product?.displayName ?? "Ticket";

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6">
      <TicketOffer price={price} suffix={product ? title : "USD / month"} />
      <button
        type="button"
        disabled={!product || busy != null}
        onClick={() => {
          setBusy("buy");
          setMessage("");
          void purchaseTicket()
            .then((status) => {
              if (status === "purchased" || status === "restored") subscribe();
              else if (status === "pending") setMessage("Purchase is pending approval.");
              else if (status === "cancelled") setMessage("Purchase cancelled.");
            })
            .catch(() => {
              setMessage("The App Store could not complete this purchase.");
            })
            .finally(() => setBusy(null));
        }}
        className="inline-flex h-12 items-center justify-center rounded-control bg-gold px-4 text-base font-semibold text-ink disabled:opacity-60"
      >
        {busy === "buy" ? "Buying…" : `Buy ${price}`}
      </button>
      <button
        type="button"
        disabled={busy != null}
        onClick={() => {
          setBusy("restore");
          setMessage("");
          void restoreTicketPurchases()
            .then((entitled) => {
              if (entitled) subscribe();
              else setMessage("No Ticket subscription was found for this Apple ID.");
            })
            .catch(() => {
              setMessage("Restore Purchases could not finish. Try again.");
            })
            .finally(() => setBusy(null));
        }}
        className="inline-flex h-12 items-center justify-center rounded-control border border-line px-4 text-base font-semibold text-fg disabled:opacity-60"
      >
        {busy === "restore" ? "Restoring…" : "Restore Purchases"}
      </button>
      <p className="text-sm text-subtle">
        Ticket is an auto-renewing App Store subscription. Payment is charged to your Apple ID.
        Manage or cancel it in Settings.
      </p>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </div>
  );
}

function Feature({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <li className="rounded-card border border-line bg-surface px-4 py-3">
      <p className="font-mono text-xs text-gold">{index}</p>
      <h2 className="mt-1 font-display text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-1 text-sm text-muted">{body}</p>
    </li>
  );
}

function Desk({ owner, nativeIos }: { owner: boolean; nativeIos: boolean }) {
  const search = edgeRoute.useSearch();
  const sheet = search.sheet;
  const cancel = useEdge((state) => state.cancel);
  const [ending, setEnding] = useState(false);
  const open = search.player ? characterById(search.player) : undefined;
  const paidLabel = nativeIos ? "App Store · Ticket" : `PayPal · ${EDGE_PRICE} USD`;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6">
      <div>
        <p className="text-sm text-gold">{owner ? "Owner" : paidLabel}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight">Cheat sheet</h1>
        <p className="mt-2 text-base text-muted">{EDGE_BLURB}</p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Ticket">
        {ticketSheets.map((item) => (
          <SheetLink key={item} sheet={item} current={sheet}>
            {item}
          </SheetLink>
        ))}
      </div>

      {open ? <CharacterSheet character={open} /> : null}
      <LiveStrip />
      {sheet === "Markets" ? <MarketsDesk /> : null}
      {sheet === "Card" ? <CardDesk /> : null}
      {sheet === "Fantasy" ? <FantasyDesk /> : null}
      {sheet === "Feeds" ? <FeedsDesk /> : null}

      {owner ? (
        <p className="text-sm text-subtle">
          Unlocked for you. Everyone else still unlocks Ticket with{" "}
          {nativeIos ? "an App Store subscription" : `PayPal for ${EDGE_PRICE} USD`}.
        </p>
      ) : ending ? (
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={cancel}
            className="inline-flex h-11 items-center justify-center rounded-control border border-line px-4 text-sm text-muted"
          >
            Lock this device
          </button>
          <button type="button" onClick={() => setEnding(false)} className="inline-flex h-11 items-center text-sm text-gold">
            Keep the ticket
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setEnding(true)} className="self-start text-sm text-subtle">
          Cancel on this device
        </button>
      )}
      {!owner && ending ? (
        <p className="text-sm text-subtle">
          This only locks Ticket here. It does not refund the{" "}
          {nativeIos ? "App Store subscription" : "PayPal payment"}.
        </p>
      ) : null}

      <FinePrint />
    </div>
  );
}

function nameFor(slug: string) {
  const names: Record<string, string> = {
    steelers: "Steelers",
    penguins: "Penguins",
    pirates: "Pirates",
    panthers: "Panthers",
    duquesne: "Duquesne",
    riverhounds: "Riverhounds",
  };
  return names[slug] ?? slug;
}

function LiveStrip() {
  const desk = useLiveDesk();
  if (!desk || desk.clubs.length === 0) return null;
  return (
    <ul className="grid gap-2">
      {desk.clubs.map((club) => (
        <li key={club.slug} className="rounded-card border border-line bg-surface px-4 py-3">
          <p className="text-sm text-gold">
            {nameFor(club.slug)} · {club.record ?? "Record not on the feed"}
          </p>
          {club.line ? <p className="mt-1 text-sm text-fg">{club.line}</p> : null}
          {club.aside ? <p className="mt-1 text-sm text-muted">{club.aside}</p> : null}
        </li>
      ))}
    </ul>
  );
}

function SheetLink({
  sheet,
  current,
  children,
}: {
  sheet: TicketSheet;
  current: TicketSheet;
  children: string;
}) {
  const on = sheet === current;
  return (
    <Link
      to="/edge"
      search={{ sheet }}
      role="tab"
      aria-selected={on}
      className={cn(
        "inline-flex h-11 items-center rounded-full border px-4 text-sm font-medium",
        on ? "border-gold bg-gold text-ink" : "border-line bg-surface text-muted",
      )}
    >
      {children}
    </Link>
  );
}

function MarketsDesk() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Look these up in a prediction app. The figure is the Dec. 15 desk, not a live price, and nothing is bought here.
      </p>
      {contracts.map((contract) => (
        <MarketCard key={contract.id} contract={contract} />
      ))}
    </div>
  );
}

function MarketCard({ contract }: { contract: Contract }) {
  return (
    <section className="rounded-card border border-line bg-surface p-4">
      <p className="text-sm text-gold">Prediction apps</p>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{contract.question}</h2>
      <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-gold">{contract.figure}</p>
      <p className="mt-3 text-sm text-muted">{contract.source}</p>
      <p className="mt-3 text-sm text-fg">
        Search that question in the app and compare the live yes price to {contract.figure}. This sheet does not quote a contract and does not take a side.
      </p>
    </section>
  );
}

function CardDesk() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Take the facts into a sportsbook. The snapshot has no spread, moneyline, or total, so none is filled in.
      </p>
      {cardGames.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}

function GameCard({ game }: { game: CardGame }) {
  return (
    <section className="rounded-card border border-line bg-surface p-4">
      <p className="text-sm text-gold">{game.when}</p>
      <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight">{game.title}</h2>
      <p className="mt-3 text-sm text-fg">
        In a sportsbook, open {game.us} against {game.them} and read the live number there.
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {game.facts.map((fact) => (
          <li key={fact} className="text-sm text-muted">
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}

function FantasyDesk() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Standard scoring on the posted line only: pass yards ÷ 25, pass TD × 4, interception × −2, rush or receiving yards ÷ 10, touchdown × 6. A lookup list for a fantasy app, not a lineup that gets submitted.
      </p>
      <section>
        <h2 className="mb-3 font-display text-xl font-semibold tracking-tight">Season lookups</h2>
        <ul className="flex flex-col gap-3">
          {seasonPlayers.map((player) => (
            <PlayerLink key={player.id} player={player} hint="Season window. Check the live roster and scoring in your league." />
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-display text-xl font-semibold tracking-tight">One-game lookups</h2>
        <p className="mb-3 text-sm text-muted">Do not drop these into a season-long lineup. The window is one game.</p>
        <ul className="flex flex-col gap-3">
          {gameLines.map((player) => (
            <PlayerLink key={player.id} player={player} hint="One game only." />
          ))}
        </ul>
      </section>
    </div>
  );
}

function FeedsDesk() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Free live feeds from the league or the school. These are scoreboards and play-by-play. A full video stream is only free when that page says it is.
      </p>
      <ul className="flex flex-col gap-3">
        {liveFeeds.map((feed) => (
          <li key={feed.id} className="rounded-card border border-line bg-surface p-4">
            <p className="text-sm text-gold">{feed.club}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight">{feed.title}</h2>
            <p className="mt-2 text-sm text-muted">{feed.note}</p>
            <a
              href={feed.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink"
            >
              Open the live feed
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlayerLink({ player, hint }: { player: FantasyPlayer; hint: string }) {
  return (
    <li className="overflow-hidden rounded-card border border-line bg-surface">
      <Link to="/edge" search={{ sheet: "Fantasy", player: player.id }} className="block p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-xl font-semibold tracking-tight">{player.name}</p>
          <p className="font-display text-2xl font-semibold tabular-nums text-gold">{player.points.toFixed(1)}</p>
        </div>
        <p className="mt-1 text-sm text-muted">
          {player.team} · {player.pos}
        </p>
        <p className="mt-2 font-mono text-xs text-subtle">{player.formula}</p>
        <p className="mt-2 text-sm text-muted">{player.note}</p>
        <p className="mt-2 text-sm text-fg">{hint}</p>
        <p className="mt-3 text-sm font-semibold text-gold">Open the posted line</p>
      </Link>
    </li>
  );
}

function CharacterSheet({ character }: { character: EdgeCharacter }) {
  return (
    <section id="edge-sheet" className="scroll-mt-24 rounded-card border border-line border-t-2 border-t-gold bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-gold">
          {character.team} · {character.pos} · {character.window}
        </p>
        <Link
          to="/edge"
          search={{ sheet: "Fantasy" }}
          className="inline-flex h-11 shrink-0 items-center rounded-control border border-line px-3 text-sm text-muted"
        >
          Close
        </Link>
      </div>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">{character.name}</h2>
      <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-gold">{character.line}</p>
      {character.points != null ? (
        <p className="mt-2 font-mono text-sm tabular-nums text-muted">{character.points.toFixed(1)} from the posted line</p>
      ) : null}
      <ul className="mt-4 grid grid-cols-2 gap-2">
        {character.stats.map((stat) => (
          <li key={stat.label} className="rounded-control border border-line px-3 py-2">
            <p className="text-xs text-subtle">{stat.label}</p>
            <p className="font-display text-xl font-semibold tabular-nums">{stat.value}</p>
          </li>
        ))}
      </ul>
      {character.formula ? <p className="mt-4 font-mono text-xs text-subtle">{character.formula}</p> : null}
      <p className="mt-3 text-sm text-muted">{character.missing}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {character.context.map((line) => (
          <li key={line} className="text-sm text-fg">
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-fg">Look this name up in your fantasy app. This sheet does not submit a lineup.</p>
    </section>
  );
}

function FinePrint() {
  return (
    <p className="pb-6 text-sm text-subtle">
      Suggestions only. Not a sportsbook, not a wager, and not betting advice. You have to be of legal age where you live. Live prices stay in the app you open. Every figure here is the Dec. 15 snapshot.
    </p>
  );
}
