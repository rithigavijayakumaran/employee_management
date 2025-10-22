"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = void 0;
class Role {
    constructor(name, maxReportees, canReportTo) {
        this.canReportTo = [];
        this.name = name;
        this.maxReportees = maxReportees;
        this.canReportTo = canReportTo;
    }
}
exports.Role = Role;
//# sourceMappingURL=Role.js.map