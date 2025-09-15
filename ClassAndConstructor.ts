class Pro{
  pro_name?:string;
  pro_rate?:number;
  category?:string;

  public constructor(pro_name:string , pro_rate:number , category:string){
        this.pro_name=pro_name;
        this.pro_rate=pro_rate;
        this.category=category;
  }

  displayProduct():String{
    return this.pro_name+" "+this.pro_rate+" "+this.category;
  }

}

const pro1=new Pro("Good day",20,"snacks");

console.log(pro1)