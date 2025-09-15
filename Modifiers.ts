export class Person{

    public names?:string;
    protected  age?:number;
    private email:string="";
    #password:string="";

    public constructor(names:string,age:number)
    {
        this.names=names;
        this.age=age;
        
    }
    getEmail():string{
        return this.email;
    }

     getPassword():string{
        return this.#password;
    }

     setEmail(email:string):void{
         this.email = email;
    }

     setPassword(password:string):void{
         this.#password = password;
    }
}

const person=new Person("raju",34);
person.setEmail("raju@gmail.com")
person.setPassword("Raju@123");
console.log(person.names)
console.log(person.getEmail())
console.log(person.getPassword())