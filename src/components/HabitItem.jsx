import React from "react";

function getStreak(dates) {
  let streak = 0;
  let current = new Date();

  while (true) {
    const dateStr = current.toDateString();
    if (dates.includes(dateStr)) {
      streak++;
      current.setDate(current.getDate() - 1);
    } else break;
  }

  return streak;
}

function HabitItem({ habit, toggleHabit }) {
  const today = new Date().toDateString();
  const done = habit.completedDates.includes(today);
  const streak = getStreak(habit.completedDates);

  return (
    <div className="habit-item">
      <span>{habit.name}</span>

      <button onClick={() => toggleHabit(habit.id)}>
        {done ? "Done " : "Mark"}
      </button>

      <span> {streak} days</span>
    </div>
  );
}

export default HabitItem;