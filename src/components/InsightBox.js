import React from "react";

export default function InsightBox({ insights }) {
  return (
    <section className="panel insights" aria-labelledby="insight-title">
      <h2 id="insight-title">Suggestions</h2>
      <ul>
        {insights.map((i) => (
          <li key={i.id}>
            <strong>{i.title}</strong>
            <span className="muted">{i.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
