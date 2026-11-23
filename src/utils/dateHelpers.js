const pad = (n) => String(n).padStart(2, "0");
export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// The last 7 days, oldest first, ending today.
export function getWeek() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      key: toKey(d),
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.getDate(),
      isToday: i === 6,
    };
  });
}
