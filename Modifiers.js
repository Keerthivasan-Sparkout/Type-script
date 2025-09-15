"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _Person_password;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Person = void 0;
class Person {
    constructor(names, age) {
        this.email = "";
        _Person_password.set(this, "");
        this.names = names;
        this.age = age;
    }
    getEmail() {
        return this.email;
    }
    getPassword() {
        return __classPrivateFieldGet(this, _Person_password, "f");
    }
    setEmail(email) {
        this.email = email;
    }
    setPassword(password) {
        __classPrivateFieldSet(this, _Person_password, password, "f");
    }
}
exports.Person = Person;
_Person_password = new WeakMap();
const person = new Person("raju", 34);
person.setEmail("raju@gmail.com");
person.setPassword("Raju@123");
console.log(person.names);
console.log(person.getEmail());
console.log(person.getPassword());
