// Frontend-only mock data. Swap for fetch/axios calls when a backend exists.
import { getWeek } from "../utils/dateHelpers";

const keys = getWeek().map((d) => d.key);

export const seedHabits = [
  { id: 1, title: "Read for 30 minutes", frequency: "Daily", goal: "30 min", done: keys.filter((_, i) => i !== 2) },
  { id: 2, title: "Drink 3L water", frequency: "Daily", goal: "3 litres", done: keys.filter((_, i) => i % 2 === 0) },
  { id: 3, title: "Exercise", frequency: "Weekly", goal: "4 sessions", done: [keys[1], keys[3], keys[5]] },
];
