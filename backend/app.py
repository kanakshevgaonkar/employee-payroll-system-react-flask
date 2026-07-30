from flask import Flask
from flask_cors import CORS
from database import db
from routes.employee_routes import employee_bp
from routes.payroll_routes import payroll_bp
from models.user import User
from routes.auth_routes import auth_bp

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///employees.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

app.register_blueprint(employee_bp)
app.register_blueprint(payroll_bp)
app.register_blueprint(auth_bp)

@app.route("/")
def home():
    return "Employee Payroll System Backend Running!"
if __name__ == "__main__":

    with app.app_context():

        db.create_all()

        # Create default admin
        admin = User.query.filter_by(username="admin").first()

        if not admin:
            admin = User(
                username="admin",
                password="admin123",
                role="admin"
            )
            db.session.add(admin)
            print("✅ Default admin user created!")

        # Create default employee
        employee = User.query.filter_by(username="kanak").first()

        if not employee:
            employee = User(
                username="kanak",
                password="12345",
                role="employee",
                employee_id=1
            )
            db.session.add(employee)
            print("✅ Default employee user created!")

            db.session.commit()

        users = User.query.all()

        for u in users:
            print(
                u.id,
                u.username,
                u.password,
                u.role,
                u.employee_id
            )
        print("=================\n")



app.run(debug=True)