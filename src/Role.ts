export class Role {
    name : string;
    maxReportees : number;
    canReportTo : string[]=[];
    
    constructor(name : string,maxReportees : number,canReportTo : string[])
    {
        this.name = name;
        this.maxReportees = maxReportees;
        this.canReportTo = canReportTo;
    }

}