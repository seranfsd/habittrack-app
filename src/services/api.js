// Frontend-only mock data. Swap for fetch/axios calls when a backend exists.
import { getWeek } from "../utils/dateHelpers";

const keys = getWeek().map((d) => d.key);

export const getHabits = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "Read for 30 minutes",
          frequency: "daily",
          goal: "30 min",
          done: [],
        },
        {
          id: 2,
          title: "Drink 3 litres of water",
          frequency: "daily",
          goal: "3 litres",
          done: [],
        },
        {
          id: 3,
          title: "Exercise",
          frequency: "weekly",
          goal: "4 sessions",
          done: [],
        },
      ]);
    }, 500);
  });
};

