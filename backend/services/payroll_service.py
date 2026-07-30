def calculate_payroll(basic_salary):

    hra = basic_salary * 0.20
    da = basic_salary * 0.10
    tax = basic_salary * 0.05

    net_salary = basic_salary + hra + da - tax

    return {
        "basic_salary": basic_salary,
        "hra": hra,
        "da": da,
        "tax": tax,
        "net_salary": net_salary
    }

