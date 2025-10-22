"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Company = void 0;
const employee_1 = require("./employee");
const Department_1 = require("./Department");
const Role_1 = require("./Role");
class Company {
    constructor() {
        this.employees = [];
        this.departments = [];
        this.roleRules = {
            Founder: { canReportTo: [], maxReportees: Infinity },
            "Co-Founder": { canReportTo: [], maxReportees: 2 },
            Director: { canReportTo: ["Founder", "Co-Founder"], maxReportees: Infinity },
            Manager: { canReportTo: ["Director"], maxReportees: Infinity },
            Supervisor: { canReportTo: ["Manager"], maxReportees: 4 },
            Worker: { canReportTo: ["Supervisor", "Manager"], maxReportees: 0 },
        };
    }
    addEmployee(id, role, departmentName, reportsToId) {
        const rule = this.roleRules[role];
        if (!rule) {
            console.error(`ERR: Invalid role '${role}'`);
            return;
        }
        let reportsTo;
        if (reportsToId) {
            reportsTo = this.employees.find(e => e.id === reportsToId);
            if (!reportsTo) {
                console.error(`ERR: Invalid entry. No Employee with id '${reportsToId}' found.`);
                return;
            }
            if (!rule.canReportTo.includes(reportsTo.role.name)) {
                console.error(`ERR: A ${role} cannot report to ${reportsTo.role.name}.`);
                return;
            }
            if (!(reportsTo.reportees.length < rule.maxReportees)) {
                console.error(`Error: Reporting person maximum count reached!`);
                return;
            }
        }
        else if (rule.canReportTo.length > 0) {
            console.error(`ERR: ${id} must report to someone`);
            return;
        }
        let department;
        if (departmentName) {
            department = this.departments.find(d => d.name === departmentName);
            if (!department) {
                department = new Department_1.Department(departmentName);
                this.departments.push(department);
            }
        }
        const newRole = new Role_1.Role(role, rule.maxReportees, rule.canReportTo);
        const newEmployee = new employee_1.Employee(id, newRole, reportsTo, department);
        this.employees.push(newEmployee);
        if (reportsTo) {
            reportsTo.reportees.push(newEmployee);
        }
        console.log(`Employee ${id} (${role}) added successfully!`);
    }
}
exports.Company = Company;
//# sourceMappingURL=Company.js.map