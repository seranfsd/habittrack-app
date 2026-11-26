import React, { useState,useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AddHabit from "./pages/AddHabit";
import EditHabit from "./pages/EditHabit";
import { getHabits } from "./services/api";

export default function App() {
  const [habits, setHabits] = useState([]);
  
  useEffect(() => {
  getHabits().then(data => setHabits(data));
}, []);


  const toggle = (id, key) =>
    setHabits((hs) =>
      hs.map((h) =>
        h.id === id ? { ...h, done: h.done.includes(key) ? h.done.filter((k) => k !== key) : [...h.done, key] } : h
      )
    );
  const add = (h) => setHabits((hs) => [...hs, { ...h, id: Date.now(), done: [] }]);
  const update = (id, h) => setHabits((hs) => hs.map((x) => (x.id === id ? { ...x, ...h } : x)));
  const remove = (id) => setHabits((hs) => hs.filter((h) => h.id !== id));

  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard habits={habits} onToggle={toggle} onDelete={remove} />} />
          <Route path="/habits/new" element={<AddHabit onAdd={add} />} />
          <Route path="/habits/:id/edit" element={<EditHabit habits={habits} onUpdate={update} />} />
        </Routes>
      </main>
    </>
  );
}
