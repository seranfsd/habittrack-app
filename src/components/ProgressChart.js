import React from "react";

export default function ProgressChart({ habits, week }) {
  const bars = week.map((d) => {
    const n = habits.filter((h) => h.done.includes(d.key)).length;
    return { ...d, pct: habits.length ? Math.round((n / habits.length) * 100) : 0 };
  });
  return (
    <section className="panel" aria-labelledby="chart-title">
      <h2 id="chart-title">Daily completion</h2>
      <div className="chart">
        {bars.map((b) => (
          <div key={b.key} className="bar-col">
            <span className="bar-val">{b.pct}%</span>
            <div className="bar-track">
              <div className={`bar ${b.isToday ? "today" : ""}`} style={{ height: `${b.pct}%` }} />
            </div>
            <span className="muted">{b.weekday}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
