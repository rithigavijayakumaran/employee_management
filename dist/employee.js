"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
class Employee {
    constructor(id, role, reportsTo, department) {
        this.reportees = [];
        this.id = id;
        this.role = role;
        this.reportsTo = reportsTo;
        this.department = department;
    }
}
exports.Employee = Employee;
//# sourceMappingURL=employee.js.map