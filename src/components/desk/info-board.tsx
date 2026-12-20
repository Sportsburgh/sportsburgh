import { Link } from "@tanstack/react-router";
import { updatedLabel, type Club } from "@/data/clubs";
import { weeklyFor, type WeeklyWindow } from "@/data/weekly";

const windowLabel: Record<WeeklyWindow, string> = {
  Week: "Week",
  Last: "Last game",
  Season: "Season",
};

export function InfoBoard({ clubs }: { clubs: Club[] }) {
  const rows = clubs.flatMap((club) => {
    const call = weeklyFor(club.slug);
    return call ? [{ club, call }] : [];
  });

  if (rows.length === 0) return null;

  return (
    <section aria-label="Player of the week">
      <div className="overflow-hidden rounded-card border border-[#1c4a30] bg-[#041208] p-1">
        <div
          className="rounded-[1rem] px-3 py-4 sm:px-4"
          style={{
            backgroundImage:
              "radial-gradient(rgba(93,255,122,0.16) 0.9px, transparent 0.9px)",
            backgroundSize: "4px 4px",
          }}
        >
          <div className="mb-3 flex items-end justify-between gap-3 border-b border-[#1c4a30] pb-3">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#5dff7a] uppercase">
                Sports info board
              </p>
              <h2 className="mt-1 font-mono text-lg tracking-[0.14em] text-fg uppercase">
                Player of the week
              </h2>
            </div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-gold uppercase">
              {updatedLabel}
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 sm:gap-x-6">
            {rows.map(({ club, call }) => (
              <li key={club.slug} className="border-b border-[#163524]">
                <Link
                  to="/team/$slug"
                  params={{ slug: club.slug }}
                  className="block py-3"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
                      {club.short}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#8fbf96] uppercase">
                      {windowLabel[call.window]}
                    </p>
                  </div>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <p className="font-mono text-base tracking-wide text-fg uppercase">
                      {call.name}
                      <span className="ml-2 text-[11px] tracking-[0.14em] text-[#8fbf96]">
                        {call.role}
                      </span>
                    </p>
                    <p
                      className="shrink-0 font-mono text-xl font-semibold tracking-wider text-[#5dff7a] uppercase"
                      style={{ textShadow: "0 0 12px rgba(93,255,122,0.45)" }}
                    >
                      {call.line}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-[#b7d8c0]">{call.detail}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-[11px] tracking-wide text-[#8fbf96] uppercase">
            Desk pick from the snapshot. Not an official award.
          </p>
        </div>
      </div>
    </section>
  );
}
