from app import app
from database import db
from models.user import User

with app.app_context():

    admin = User.query.filter_by(username="admin").first()
    if admin:
        admin.password = "Adm!n#2026$Payroll"

    employee = User.query.filter_by(username="kanak").first()
    if employee:
        employee.password = "K@nAk#2026$Employee"

    db.session.commit()

    print("✅ Passwords updated successfully!")