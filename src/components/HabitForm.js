import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HabitForm({ initial, submitLabel, onSubmit }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial || { title: "", frequency: "Daily", goal: "" });
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
    navigate("/dashboard");
  };

  return (
    <form className="panel form" onSubmit={submit}>
      <label>
        Habit name
        <input name="title" value={form.title} onChange={set} placeholder="e.g. Read for 30 minutes" required />
      </label>
      <label>
        How often
        <select name="frequency" value={form.frequency} onChange={set}>
          <option>Daily</option>
          <option>Weekly</option>
        </select>
      </label>
      <label>
        Goal
        <input name="goal" value={form.goal} onChange={set} placeholder="e.g. 30 min" required />
      </label>
      <div className="row">
        <button className="btn" type="submit">{submitLabel}</button>
        <button className="btn btn-quiet" type="button" onClick={() => navigate("/dashboard")}>Cancel</button>
      </div>
    </form>
  );
}
