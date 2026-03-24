import React from "react";

function Stats({ habits }) {
  const today = new Date().toDateString();

  const completed = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;

  return (
    <div>
      <h3>Total Habits: {habits.length}</h3>
      <h3>Completed Today: {completed}</h3>
    </div>
  );
}

export default Stats;