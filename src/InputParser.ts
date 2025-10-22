import * as readline from "readline"
import { Company } from "./Company";

export class InputParser{

    parseTheInput(): void{

      const rl = readline.createInterface({
         input: process.stdin,
         output: process.stdout,
      });

      rl.on("line",(input)=>{
        if(input.trim().toLocaleLowerCase()=== "exit"){
            rl.close();return;
        }
        const parts = input.trim().split(" ");
        if(parts[0]==="employee::add"){
            const[_,id,role,department,reportsTo]=parts;
            const company = new Company();
            company.addEmployee(id!,role!,department,reportsTo)
        }
        else{
            console.log("Invalid command");
        }
      })

     } 
}