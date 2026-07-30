import { useEffect, useState } from "react";

function Employees() {

    const [employees, setEmployees] = useState([]);


const [name, setName] = useState("");
const [department, setDepartment] = useState("");
const [salary, setSalary] = useState("");
const [editingId, setEditingId] = useState(null);
const [search, setSearch] = useState("");
const [departmentFilter, setDepartmentFilter] = useState("All");
const[sortOrder,setSortOrder]=useState("default");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/employees")
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error(error));
  }, []);

  function addEmployee() {

  fetch("http://127.0.0.1:5000/employees", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name,
      department,
      salary: Number(salary)
    })

  })
    .then(response => response.json())
    .then(() => {

      fetch("http://127.0.0.1:5000/employees")
        .then(res => res.json())
        .then(data => setEmployees(data));

      setName("");
      setDepartment("");
      setSalary("");

    });

}

function deleteEmployee(id) {

  fetch(`http://127.0.0.1:5000/employees/${id}`, {
    method: "DELETE"
  })
    .then(() => {

      fetch("http://127.0.0.1:5000/employees")
        .then((response) => response.json())
        .then((data) => setEmployees(data));

    });

}

function editEmployee(emp) {

  setEditingId(emp.id);

  setName(emp.name);
  setDepartment(emp.department);
  setSalary(emp.salary);

}
function updateEmployee() {

  fetch(`http://127.0.0.1:5000/employees/${editingId}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name,
      department,
      salary: Number(salary)
    })

  })
    .then(response => response.json())
    .then(() => {

      fetch("http://127.0.0.1:5000/employees")
        .then(res => res.json())
        .then(data => setEmployees(data));

      setEditingId(null);
      setName("");
      setDepartment("");
      setSalary("");

    });

}

const filteredEmployees = employees
  .filter((emp) => {
    const matchesSearch = emp.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      departmentFilter === "All" ||
      emp.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  })
  .sort((a, b) => {
    if (sortOrder === "salaryAsc") {
      return a.salary - b.salary;
    }

    if (sortOrder === "salaryDesc") {
      return b.salary - a.salary;
    }

    if (sortOrder === "name") {
      return a.name.localeCompare(b.name);
    }

    return 0;
  });

return (
  <div>

    {/* Page Header */}
    <div className="page-header">
      <div>
        <h2>Employees</h2>
        <p>Manage your organization's employees</p>
      </div>

      <button className="add-btn">
        + Add Employee
      </button>
    </div>

    {/* Search & Filters */}
    <div className="employee-toolbar">

      <input
        type="text"
        placeholder="🔍 Search employees..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <select
        value={departmentFilter}
        onChange={(e) => setDepartmentFilter(e.target.value)}
        className="toolbar-select"
      >
        <option>All</option>
        <option>AI</option>
        <option>HR</option>
        <option>Finance</option>
        <option>Sales</option>
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="toolbar-select"
      >
        <option value="default">Sort By</option>
        <option value="name">Name (A-Z)</option>
        <option value="salaryAsc">Salary (Low → High)</option>
        <option value="salaryDesc">Salary (High → Low)</option>
      </select>

    </div>

    {/* Employee Form */}
    <div className="form-card">

      <div className="employee-form">

        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <button onClick={editingId ? updateEmployee : addEmployee}>
          {editingId ? "Update Employee" : "Add Employee"}
        </button>

      </div>

    </div>

    {/* Employee Table */}
    <table className="employee-table">

      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

        {filteredEmployees.map((emp) => (

          <tr key={emp.id}>

            <td>{emp.id}</td>

            <td>{emp.name}</td>

            <td>{emp.department}</td>

            <td>${emp.salary.toLocaleString()}</td>

            <td>

              <button
                className="edit-btn"
                onClick={() => editEmployee(emp)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteEmployee(emp.id)}
              >
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>
);
}

export default Employees;