import React from "react";
import { Link } from "react-router-dom";

export default function HabitCard({ habit, streak, onDelete }) {
  return (
    <article className="habit-card">
      <div>
        <h3>{habit.title}</h3>
        <p className="muted">{habit.frequency} · Goal: {habit.goal}</p>
      </div>
      <div className="habit-card-side">
        <span className="chip">{streak} day streak</span>
        <div className="row">
          <Link className="btn btn-quiet" to={`/habits/${habit.id}/edit`}>Edit</Link>
          <button className="btn btn-quiet danger" onClick={() => onDelete(habit.id)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
