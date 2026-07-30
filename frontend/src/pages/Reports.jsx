import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function Reports() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data));
  }, []);

  const departmentData = [];

  employees.forEach((emp) => {
    const existing = departmentData.find(
      (d) => d.department === emp.department
    );

    if (existing) {
      existing.count++;
    } else {
      departmentData.push({
        department: emp.department,
        count: 1,
      });
    }
  });

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
    "#f59e0b",
    "#9333ea",
  ];

  return (
    <div>

      <h2>Reports</h2>

      <h3>Salary by Employee</h3>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={employees}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="salary" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>

      <h3 style={{ marginTop: "40px" }}>
        Employees by Department
      </h3>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={departmentData}
            dataKey="count"
            nameKey="department"
            outerRadius={120}
            label
          >
            {departmentData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}

export default Reports;