export class Academy 
{
    percentage?:number;
    performance?:string;

    public constructor( percentage:number,performance:string){
        this.percentage=percentage;
        this.performance=performance;
    }

    public  displayInfo():string{
        if(this.percentage != null  && this.performance!=null ) {
            return this.percentage?.toString()??""+" "+this.performance??"";
        } else{
            return "no update";
        }
    }
}

export class Student extends Academy{

    names?:string;
    age?:number;
    email?:string;

    public constructor( names:string,age:number,email:string,percentage:number,performance:string){
        
        super(percentage,performance);
        this.names=names;
        this.age=age;
        this.email=email;
    
    }

    public override displayInfo():string{

        return (this.names??"")+" "+(this.age?.toString()?? "")+" "+( this.email??"")+" "+(super.displayInfo());
        // if(this.names !=null && this.age!=null && this.email!=null){
        //     return this.names+" "+this.age+" "+this.email+" "+super.displayInfo();
        // }else{
        //     return "There is no data";
        // }
    }
        
}

const student=new Student("ram",23,"ram@gmail.com",80,"good");
console.log(student.displayInfo());
