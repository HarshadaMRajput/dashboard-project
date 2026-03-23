import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

function App() {

  const [role, setRole] = useState("All");

  const data = [
    { id: 1, name: "Alice", role: "Developer", tasks: 5 },
    { id: 2, name: "Bob", role: "Designer", tasks: 3 },
    { id: 3, name: "Charlie", role: "Manager", tasks: 8 },
    { id: 4, name: "David", role: "Developer", tasks: 2 }
  ];

  const filtered = role === "All"
    ? data
    : data.filter((item) => item.role === role);

  return (
    <div className="container mt-4">
      <h2>Simple Dashboard</h2>

      {/* Filter */}
      <div className="mb-3">
        <label className="me-2">Select Role:</label>
        <select
          className="form-select w-auto d-inline"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option>All</option>
          <option>Developer</option>
          <option>Designer</option>
          <option>Manager</option>
        </select>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Tasks</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.role}</td>
              <td>{item.tasks}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Chart */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="tasks" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default App;