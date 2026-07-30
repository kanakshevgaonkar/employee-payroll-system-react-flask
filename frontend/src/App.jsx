import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Payroll from "./pages/Payroll";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {

  const [page, setPage] = useState("dashboard");

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="app">

      <Sidebar
  setPage={setPage}
  user={user}
       />


      <div className="main-content">

        <Header />

        {page === "dashboard" && <Dashboard />}
        {page === "employees" && <Employees />}
        {page === "payroll" && <Payroll />}
        {page === "reports" && <Reports />}
        {page === "profile" && <Profile />}

      </div>

    </div>
  );
}

export default App;