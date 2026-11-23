import React from "react";
import { useParams, Link } from "react-router-dom";
import HabitForm from "../components/HabitForm";

export default function EditHabit({ habits, onUpdate }) {
  const { id } = useParams();
  const habit = habits.find((h) => String(h.id) === id);
  if (!habit) return <div className="auth"><h1>Habit not found</h1><Link to="/dashboard">Back to dashboard</Link></div>;
  return (
    <div className="auth">
      <h1>Edit habit</h1>
      <HabitForm
        initial={{ title: habit.title, frequency: habit.frequency, goal: habit.goal }}
        submitLabel="Save changes"
        onSubmit={(f) => onUpdate(habit.id, f)}
      />
    </div>
  );
}
