from flask import Blueprint, request, jsonify
from models.user import User

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    user = User.query.filter_by(username=username).first()

    if user and user.password == password:
        return jsonify({
            "message": "Login successful",
            "role": user.role,
            "username": user.username,
            "employee_id": user.employee_id
        }), 200

    return jsonify({
        "message": "Invalid username or password"
    }), 401