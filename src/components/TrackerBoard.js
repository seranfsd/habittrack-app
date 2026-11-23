import React from "react";

export default function TrackerBoard({ habits, week, onToggle }) {
  return (
    <section className="panel" aria-labelledby="week-title">
      <h2 id="week-title">This week</h2>
      <div className="scroll">
        <div className="board" style={{ "--cols": week.length }}>
          <div />
          {week.map((d) => (
            <div key={d.key} className={`day-head ${d.isToday ? "today" : ""}`}>
              {d.weekday}
              <b>{d.date}</b>
            </div>
          ))}
          {habits.map((h) => (
            <React.Fragment key={h.id}>
              <div className="board-name">{h.title}</div>
              {week.map((d) => {
                const on = h.done.includes(d.key);
                return (
                  <button
                    key={d.key}
                    className={`stamp ${on ? "on" : ""}`}
                    aria-pressed={on}
                    aria-label={`${h.title}, ${d.weekday} ${d.date}`}
                    onClick={() => onToggle(h.id, d.key)}
                  >
                    {on ? "✓" : ""}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
