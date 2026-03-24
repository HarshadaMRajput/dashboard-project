import React from "react";
import HabitItem from "./HabitItem";

function HabitList({ habits, toggleHabit, filter }) {
  const today = new Date().toDateString();

  const filtered = habits.filter((habit) => {
    const done = habit.completedDates.includes(today);

    if (filter === "completed") return done;
    if (filter === "pending") return !done;
    return true;
  });

  return (
    <div>
      {filtered.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          toggleHabit={toggleHabit}
        />
      ))}
    </div>
  );
}

export default HabitList;