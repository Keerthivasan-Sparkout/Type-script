"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = exports.Academy = void 0;
class Academy {
    constructor(percentage, performance) {
        this.percentage = percentage;
        this.performance = performance;
    }
    displayInfo() {
        var _a, _b, _c;
        if (this.percentage != null && this.performance != null) {
            return (_c = (_b = (_a = this.percentage) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "" + " " + this.performance) !== null && _c !== void 0 ? _c : "";
        }
        else {
            return "no update";
        }
    }
}
exports.Academy = Academy;
class Student extends Academy {
    constructor(names, age, email, percentage, performance) {
        super(percentage, performance);
        this.names = names;
        this.age = age;
        this.email = email;
    }
    displayInfo() {
        var _a, _b, _c, _d;
        return ((_a = this.names) !== null && _a !== void 0 ? _a : "") + " " + ((_c = (_b = this.age) === null || _b === void 0 ? void 0 : _b.toString()) !== null && _c !== void 0 ? _c : "") + " " + ((_d = this.email) !== null && _d !== void 0 ? _d : "") + " " + (super.displayInfo());
        // if(this.names !=null && this.age!=null && this.email!=null){
        //     return this.names+" "+this.age+" "+this.email+" "+super.displayInfo();
        // }else{
        //     return "There is no data";
        // }
    }
}
exports.Student = Student;
const student = new Student("ram", 23, "ram@gmail.com", 80, "good");
console.log(student.displayInfo());
