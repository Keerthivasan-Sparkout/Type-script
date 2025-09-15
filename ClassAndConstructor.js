"use strict";
class Pro {
    constructor(pro_name, pro_rate, category) {
        this.pro_name = pro_name;
        this.pro_rate = pro_rate;
        this.category = category;
    }
    displayProduct() {
        return this.pro_name + " " + this.pro_rate + " " + this.category;
    }
}
const pro1 = new Pro("Good day", 20, "snacks");
console.log(pro1);
