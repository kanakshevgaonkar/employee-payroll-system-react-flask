from flask import Blueprint, jsonify, request
from models.employee import Employee
from database import db

employee_bp = Blueprint("employee", __name__)


# Get all employees
@employee_bp.route("/employees", methods=["GET"])
def get_employees():

    employees = Employee.query.all()

    result = []

    for emp in employees:
        result.append({
            "id": emp.id,
            "name": emp.name,
            "salary": emp.salary,
            "department": emp.department
        })

    return jsonify(result)


# Add employee
@employee_bp.route("/employees", methods=["POST"])
def add_employee():

    data = request.json

    employee = Employee(
        name=data["name"],
        salary=data["salary"],
        department=data["department"]
    )

    db.session.add(employee)
    db.session.commit()

    return jsonify({
        "message": "Employee added successfully",
        "employee": {
            "id": employee.id,
            "name": employee.name,
            "salary": employee.salary,
            "department": employee.department
        }
    })


# Update employee
@employee_bp.route("/employees/<int:id>", methods=["PUT"])
def update_employee(id):

    employee = Employee.query.get(id)

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    data = request.json

    employee.name = data.get("name", employee.name)
    employee.salary = data.get("salary", employee.salary)
    employee.department = data.get("department", employee.department)

    db.session.commit()

    return jsonify({
        "message": "Employee updated successfully"
    })


# Delete employee
@employee_bp.route("/employees/<int:id>", methods=["DELETE"])
def delete_employee(id):

    employee = Employee.query.get(id)

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    db.session.delete(employee)
    db.session.commit()

    return jsonify({
        "message": "Employee deleted successfully"
    })
