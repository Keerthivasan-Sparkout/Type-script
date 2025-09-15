"use strict";
class Employee {
    constructor() {
        this.email = "sri2gmail.com";
    }
}
Employee.names = "sri";
Employee.employee_Id = 345;
const emp = new Employee();
console.log(Employee.names + " " + Employee.employee_Id + " " + emp.email);
