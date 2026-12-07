export const revalidate = 3600;

// shortcut: scrapes GitHub's public contributions fragment (no token needed), switch to the GraphQL API if the markup changes
export async function GET() {
  try {
    const res = await fetch("https://github.com/users/ayush9h/contributions", {
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return Response.json(null);
    const html = await res.text();

    const counts = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g))
      counts.set(m[1], parseInt(m[2]) || 0); // "No contributions…" → 0

    const days = [...html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)]
      .map(([td]) => {
        const id = td.match(/id="([^"]+)"/)?.[1] ?? "";
        return {
          date: td.match(/data-date="([^"]+)"/)?.[1] ?? "",
          level: Number(td.match(/data-level="(\d)"/)?.[1] ?? 0),
          count: counts.get(id) ?? 0,
        };
      })
      .filter((d) => d.date)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (!days.length) return Response.json(null);
    const total = days.reduce((s, d) => s + d.count, 0);
    return Response.json({ total, days });
  } catch {
    return Response.json(null);
  }
}
