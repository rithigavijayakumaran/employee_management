import { Employee } from "./employee";
export class Department{
    name : string;
    employeesList: Employee[]=[];

    constructor (name:string){
        this.name = name;
    }
}