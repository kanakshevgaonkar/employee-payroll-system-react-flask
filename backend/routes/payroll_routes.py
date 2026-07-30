from flask import Blueprint, jsonify
from models.employee import Employee
from models.payroll import Payroll
from services.payroll_service import calculate_payroll
from database import db

payroll_bp = Blueprint("payroll", __name__)


@payroll_bp.route("/payroll/<int:id>", methods=["GET"])
def get_payroll(id):

    employee = Employee.query.get(id)

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    payroll = calculate_payroll(employee.salary)

    return jsonify({
        "employee_id": employee.id,
        "employee_name": employee.name,
        "department": employee.department,
        **payroll
    })

@payroll_bp.route("/payroll/<int:id>", methods=["POST"])
def save_payroll(id):

    employee = Employee.query.get(id)

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    payroll_data = calculate_payroll(employee.salary)

    payroll = Payroll(
        employee_id=employee.id,
        basic_salary=payroll_data["basic_salary"],
        hra=payroll_data["hra"],
        da=payroll_data["da"],
        tax=payroll_data["tax"],
        net_salary=payroll_data["net_salary"]
    )

    db.session.add(payroll)
    db.session.commit()

    return jsonify({
        "message": "Payroll saved successfully",
        "employee": employee.name,
        **payroll_data
    })

@payroll_bp.route("/payrolls", methods=["GET"])
def get_all_payrolls():

    payrolls = Payroll.query.all()

    result = []

    for payroll in payrolls:

        employee = Employee.query.get(payroll.employee_id)

        result.append({
            "payroll_id": payroll.id,
            "employee_name": employee.name,
            "department": employee.department,
            "basic_salary": payroll.basic_salary,
            "hra": payroll.hra,
            "da": payroll.da,
            "tax": payroll.tax,
            "net_salary": payroll.net_salary
        })

    return jsonify(result)