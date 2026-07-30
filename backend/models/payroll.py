from database import db


class Payroll(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    employee_id = db.Column(
        db.Integer,
        db.ForeignKey("employee.id"),
        nullable=False
    )

    basic_salary = db.Column(db.Float, nullable=False)
    hra = db.Column(db.Float, nullable=False)
    da = db.Column(db.Float, nullable=False)
    tax = db.Column(db.Float, nullable=False)
    net_salary = db.Column(db.Float, nullable=False)
