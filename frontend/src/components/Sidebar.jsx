import {
  FaChartPie,
  FaUsers,
  FaMoneyCheckAlt,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar({ setPage , user}) {
  return (
    <div className="sidebar">

      <div>

        <h2 className="logo">💼 PayrollPro</h2>

        <ul className="sidebar-menu">

  <li onClick={() => setPage("dashboard")}>
    <FaChartPie />
    <span>Dashboard</span>
  </li>

  {user.role === "admin" ? (
    <>
      <li onClick={() => setPage("employees")}>
        <FaUsers />
        <span>Employees</span>
      </li>

      <li onClick={() => setPage("payroll")}>
        <FaMoneyCheckAlt />
        <span>Payroll</span>
      </li>

      <li onClick={() => setPage("reports")}>
        <FaChartBar />
        <span>Reports</span>
      </li>
    </>
  ) : (
    <>
      <li onClick={() => setPage("payroll")}>
        <FaMoneyCheckAlt />
        <span>My Payroll</span>
      </li>

      <li onClick={() => setPage("profile")}>
        <FaUsers />
        <span>My Profile</span>
      </li>
    </>
  )}

</ul>
        

      </div>

      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("user");
          window.location.reload();
        }}
      >
        <FaSignOutAlt />
        Logout
      </button>

    </div>
  );
}

export default Sidebar;