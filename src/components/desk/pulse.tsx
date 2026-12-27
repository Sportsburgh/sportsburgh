import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { clubs, pointsPct } from "@/data/clubs";
import { useLiveDesk } from "./live";

export function PulseChart() {
  const desk = useLiveDesk();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const rows = useMemo(
    () =>
      clubs
        .filter((club) =>
          ["steelers", "penguins", "pirates", "panthers", "riverhounds"].includes(club.slug),
        )
        .map((club) => {
          const live = desk?.clubs.find((item) => item.slug === club.slug);
          return {
            name: club.short,
            pct: live?.rate ?? Math.round(pointsPct(club) * 1000) / 10,
          };
        }),
    [desk],
  );

  return (
    <section className="rounded-card border border-line bg-surface p-5">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-xl tracking-tight">Season rate</h2>
        <p className="text-sm text-subtle">Win or points percentage</p>
      </div>
      <div className="h-56">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} barCategoryGap="28%">
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "var(--color-subtle)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={32}
              />
              <Tooltip
                cursor={{ fill: "var(--color-surface-2)" }}
                contentStyle={{
                  background: "var(--color-surface-2)",
                  border: "1px solid var(--color-line)",
                  borderRadius: 8,
                  color: "var(--color-fg)",
                  fontSize: 13,
                }}
                formatter={(value) => [`${value}%`, "Rate"]}
              />
              <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
                {rows.map((row) => (
                  <Cell
                    key={row.name}
                    fill={
                      row.name === "Steelers" || row.name === "Penguins"
                        ? "var(--color-gold)"
                        : "var(--color-subtle)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </section>
  );
}
