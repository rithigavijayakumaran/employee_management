
import {Role} from './Role'
import { Department } from './Department';
export class Employee {
   id: string;
  role: Role;
  department?: Department | undefined;
  reportsTo?: Employee|undefined;
  reportees: Employee[] = [];

  constructor(
    id: string,
    role: Role,
    reportsTo?: Employee,
    department?: Department
  ) {
    this.id = id;
    this.role = role;
    this.reportsTo = reportsTo;
    this.department = department;
  }

}