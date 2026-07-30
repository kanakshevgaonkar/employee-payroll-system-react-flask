import {
  FaUsers,
  FaMoneyCheckAlt,
  FaBuilding,
} from "react-icons/fa";

function DashboardCard({ title, value }) {
  let icon;
  let color;

  switch (title) {
    case "Total Employees":
      icon = <FaUsers />;
      color = "#2563EB";
      break;

    case "Payroll":
      icon = <FaMoneyCheckAlt />;
      color = "#10B981";
      break;

    case "Departments":
      icon = <FaBuilding />;
      color = "#F59E0B";
      break;

    default:
      icon = <FaUsers />;
      color = "#6B7280";
  }

  return (
    <div className="dashboard-card">
      <div className="card-top">
        <div
          className="card-icon"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>

        <div>
          <h3>{title}</h3>
          <h1>{value}</h1>
        </div>
      </div>

      <p className="card-footer">
        Updated just now
      </p>
    </div>
  );
}

export default DashboardCard;