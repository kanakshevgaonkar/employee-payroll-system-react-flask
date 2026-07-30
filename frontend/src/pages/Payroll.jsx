import { useEffect, useState } from "react";

function Payroll() {

  const [payrolls, setPayrolls] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    if (user.role === "admin") {

      // Admin sees payroll of all employees
      fetch("http://127.0.0.1:5000/employees")
        .then((res) => res.json())
        .then(async (employees) => {

          const payrollData = await Promise.all(

            employees.map(async (emp) => {

              const response = await fetch(
                `http://127.0.0.1:5000/payroll/${emp.id}`
              );

              const payroll = await response.json();

              return {
                name: emp.name,
                ...payroll,
              };

            })

          );

          setPayrolls(payrollData);

        });

    } else {

      // Employee sees only their own payroll
      fetch(`http://127.0.0.1:5000/payroll/${user.employee_id}`)
        .then((res) => res.json())
        .then((payroll) => {

          setPayrolls([
            {
              name: user.username,
              ...payroll,
            },
          ]);

        });

    }

  }, []);

  return (

    <div>

      <h2>Payroll Management</h2>

      <table className="employee-table">

        <thead>

          <tr>
            <th>Employee</th>
            <th>Basic Salary</th>
            <th>HRA</th>
            <th>DA</th>
            <th>Tax</th>
            <th>Net Salary</th>
          </tr>

        </thead>

        <tbody>

          {payrolls.map((payroll, index) => (

            <tr key={index}>

              <td>{payroll.name}</td>
              <td>${payroll.basic_salary.toLocaleString()}</td>
              <td>${payroll.hra.toLocaleString()}</td>
              <td>${payroll.da.toLocaleString()}</td>
              <td>${payroll.tax.toLocaleString()}</td>
              <td>${payroll.net_salary.toLocaleString()}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default Payroll;