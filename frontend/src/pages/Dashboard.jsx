import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/employees")
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error(error));
  }, []);

  const totalEmployees = employees.length;

  const totalDepartments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  const totalPayroll = employees.reduce(
    (sum, emp) => sum + emp.salary,
    0
  );

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="cards">
        <DashboardCard
          title="Total Employees"
          value={totalEmployees}
        />

        <DashboardCard
          title="Payroll"
          value={`$${totalPayroll.toLocaleString()}`}
        />

        <DashboardCard
          title="Departments"
          value={totalDepartments}
        />
      </div>
    </div>
  );
}

export default Dashboard;