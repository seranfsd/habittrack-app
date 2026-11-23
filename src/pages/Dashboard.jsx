import React from "react";
import { Link } from "react-router-dom";
import HabitCard from "../components/HabitCard";
import TrackerBoard from "../components/TrackerBoard";
import ProgressChart from "../components/ProgressChart";
import InsightBox from "../components/InsightBox";
import { getWeek } from "../utils/dateHelpers";
import { getInsights } from "../utils/aiInsights";

function streak(habit, week) {
  let n = 0;
  for (let i = week.length - 1; i >= 0 && habit.done.includes(week[i].key); i--) n++;
  return n;
}

export default function Dashboard({ habits, onToggle, onDelete }) {
  const week = getWeek();
  const today = week[week.length - 1];
  const doneToday = habits.filter((h) => h.done.includes(today.key)).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Today, {doneToday} of {habits.length} done</h1>
          <p className="muted">Tap a circle to stamp a habit as completed.</p>
        </div>
        <Link className="btn" to="/habits/new">Add habit</Link>
      </div>

      {habits.length === 0 ? (
        <div className="panel empty">
          <h2>No habits yet</h2>
          <p className="muted">Add your first habit to start tracking.</p>
          <Link className="btn" to="/habits/new">Add habit</Link>
        </div>
      ) : (
        <div className="grid">
          <div className="stack">
            <TrackerBoard habits={habits} week={week} onToggle={onToggle} />
            <ProgressChart habits={habits} week={week} />
          </div>
          <div className="stack">
            <InsightBox insights={getInsights(habits, week)} />
            <section aria-label="Your habits" className="stack">
              {habits.map((h) => (
                <HabitCard key={h.id} habit={h} streak={streak(h, week)} onDelete={onDelete} />
              ))}
            </section>
          </div>
        </div>
      )}
    </>
  );
}
