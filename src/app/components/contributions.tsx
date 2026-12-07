"use client";
import { useEffect, useState } from "react";
import { SectionDivider, SectionWrapper } from "../elements/compstruct";

type Day = { date: string; level: number; count: number };

const LEVELS = [
  "bg-stone-100 dark:bg-stone-900",
  "bg-stone-200 dark:bg-stone-800",
  "bg-stone-300 dark:bg-stone-700",
  "bg-stone-400 dark:bg-stone-600",
  "bg-stone-500 dark:bg-stone-500",
];

// dates are plain YYYY-MM-DD, so format in UTC to avoid off-by-one days
const fmt = (d: string, o: Intl.DateTimeFormatOptions) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", ...o });

export default function Contributions() {
  const [data, setData] = useState<{ total: number; days: Day[] } | null>(null);

  useEffect(() => {
    fetch("/contributions")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  const days = data?.days ?? [];
  // pad the first week so each column runs Sunday → Saturday
  const pad = days.length ? new Date(days[0].date + "T00:00:00Z").getUTCDay() : 0;
  const weeks = Math.ceil((pad + days.length) / 7) || 53;

  // label a column when its first day starts a new month
  const months: { col: number; label: string }[] = [];
  for (let c = 0; c < weeks; c++) {
    const d = days[Math.max(0, c * 7 - pad)];
    if (!d) break;
    const label = new Date(d.date + "T00:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", month: "short" });
    if (months.at(-1)?.label !== label) months.push({ col: c, label });
  }
  if (months[1] && months[1].col - months[0].col < 3) months.shift(); // no overlapping first label
  if (months.length && weeks - months.at(-1)!.col < 3) months.pop(); // no clipped last label

  const cols = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  return (
    <>
      <SectionWrapper>
        <div className="p-4 font-mont">
          <div className="overflow-x-auto">
            <div className="min-w-[40rem]">
              <div className="grid gap-[3px] mb-2 text-xs text-stone-500 dark:text-stone-400" style={cols}>
                {months.map((m) => (
                  <span key={m.col} style={{ gridColumnStart: m.col + 1 }} className="whitespace-nowrap">
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="grid grid-flow-col grid-rows-7 gap-[3px]" style={cols}>
                {Array.from({ length: pad }, (_, i) => <span key={`p${i}`} />)}
                {(days.length ? days : Array.from({ length: 371 }, () => null)).map((d, i) => (
                  <span
                    key={d?.date ?? i}
                    title={d ? `${d.count || "No"} contribution${d.count === 1 ? "" : "s"} on ${fmt(d.date, { day: "numeric", month: "short", year: "numeric" })}` : undefined}
                    className={`aspect-square rounded-[2px] ${LEVELS[d?.level ?? 0]}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-stone-500 dark:text-stone-400">
            <p>
              {data
                ? `${data.total.toLocaleString("en-US")} contributions, ${fmt(days[0].date, { day: "numeric", month: "short", year: "numeric" })} – ${fmt(days.at(-1)!.date, { day: "numeric", month: "short", year: "numeric" })}. `
                : "Loading contributions… "}
              Source:{" "}
              <a href="https://github.com/ayush9h" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-stone-900 dark:hover:text-stone-100">
                GitHub
              </a>
              .
            </p>
            <div className="flex items-center gap-1" aria-hidden="true">
              Less
              {LEVELS.map((l) => <span key={l} className={`h-3 w-3 rounded-[2px] ${l}`} />)}
              More
            </div>
          </div>
        </div>
      </SectionWrapper>
      <SectionDivider />
    </>
  );
}
