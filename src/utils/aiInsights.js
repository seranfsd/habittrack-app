// Presentational placeholder: builds simple tips from the data on screen.
export function getInsights(habits, week) {
  const total = habits.length * week.length || 1;
  const done = habits.reduce((n, h) => n + week.filter((d) => h.done.includes(d.key)).length, 0);
  const rate = Math.round((done / total) * 100);
  const best = [...habits].sort((a, b) => b.done.length - a.done.length)[0];
  return [
    { id: 1, title: `${rate}% of habits done this week`, text: "Aim for one more check-in each day to move this up." },
    best && { id: 2, title: `${best.title} is your steadiest habit`, text: "Pair a weaker habit with it so they happen together." },
    { id: 3, title: "Evenings look easier", text: "Try a reminder after dinner for habits you often skip." },
  ].filter(Boolean);
}
