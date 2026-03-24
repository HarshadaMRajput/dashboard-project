import { useState, useEffect } from "react";

import "./App.css";
function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);
  const [filter, setFilter] = useState("all");

  //  Load from localStorage
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits"));
    if (savedHabits) {
      setHabits(savedHabits);
    }
  }, []);
  //  Save to localStorage
 useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  //  Add habit
  const addHabit = () => {
    if (!habit.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: habit,
      completedDates: [],
    };

    setHabits([...habits, newHabit]);
    setHabit("");
  };

  //  Toggle complete
  const toggleHabit = (id) => {
    const today = new Date().toDateString();

    setHabits(
      habits.map((h) => {
        if (h.id === id) {
          const done = h.completedDates.includes(today);

          return {
            ...h,
            completedDates: done
              ? h.completedDates.filter((d) => d !== today)
              : [...h.completedDates, today],
          };
        }
        return h;
      })
    );
  };

  //  Streak logic
  const getStreak = (dates) => {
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
  };

  const today = new Date().toDateString();

  //  Stats
  const completedToday = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;

  //  Filter
  const filteredHabits = habits.filter((h) => {
    const done = h.completedDates.includes(today);

    if (filter === "completed") return done;
    if (filter === "pending") return !done;
    return true;
  });

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Smart Habit Tracker</h1>

      {/*  Add Habit */}
      <input
        type="text"
        placeholder="Enter habit..."
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
      />
      <button onClick={addHabit}>Add</button>

      {/*  Filter */}
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/*  Stats */}
      <h2>Total Habits: {habits.length}</h2>
      <h2>Completed Today: {completedToday}</h2>

      {/*  Habit List */}
      <ul>
        {filteredHabits.map((h) => {
          const done = h.completedDates.includes(today);
          const streak = getStreak(h.completedDates);

          return (
            <li key={h.id}>
              {h.name}
              <button onClick={() => toggleHabit(h.id)}>
                {done ? " Done" : "Mark"}
              </button>
               {streak}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;