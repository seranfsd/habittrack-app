import React from "react";
import HabitForm from "../components/HabitForm";

export default function AddHabit({ onAdd }) {
  return (
    <div className="auth">
      <h1>Add a habit</h1>
      <HabitForm submitLabel="Save habit" onSubmit={onAdd} />
    </div>
  );
}
