import defaultfn, { addfn,substractfn } from "./modules.js";
import logMsg,{value,fruitfn} from"./module2.js"

//Template literals->are strings define with backticks(`),that allows you to embed variables,expressions,and even create multi line-strings easily.
// 1. Basic strings examples
let greeting=`Hello world!`
console.log(greeting);

//2.string interpolation
let name="Rodiyat"
let age=10

let msg=`My name is ${name} and i am ${age} years old`
console.log(msg);


let a=10
let b=15
let sum=`the sum of  ${a} and ${b} is ${a+b}`
console.log(sum);

//multi-line strings->write strings across multiple lines wwithout using /n(new line) 
//example
let poem=`Roses and red 
violets are blues 
Template literals 
make coding smooth too`
console.log(poem);

let html=`<p>Hello ${name}!</p>`
document.body.innerHTML =html
console.log(html);

let product=`laptop`
let price=200
console.log(` product:${product}
     Item:$${price}`);

//modules->it is a way to organise code and to support reuseable files that can import and export functionality.

console.log(addfn(2,3));
console.log(substractfn(2,3));
console.log(logMsg(`Hello ${name}`));

defaultfn("micheal")

console.log(value);
fruitfn()


//CLASS->it is a blueprint/template for creating objects with shared properties and methods

//the constructors method is called automatically when a new object is created.
//methods;are function defined inside class that describes behaviour.

class car{
     constructor(name,year){
          this.name=name;
          this.year=year;
     }
     drive(){
          return`he owns a ${this.name} created  in the year ${this.year}`
     }
}

const  mycar =new car("toyota",2020)
console.log(mycar);
console.log(mycar.drive());


class rectangle {
     constructor(height,width){
          this.height=height
          this.width=width
     }
     area(){
          return this.height*this.width
     }
}

const result =new rectangle(10,20)
console.log(result);
console.log(result.area());


//inheritance->one class can extend another,reusing and customizing functionality.
class Animal {
     constructor(name,sound){
          this.name=name
          this.sound=sound
     }
     speak (){
          return `A ${this.name} ${this.sound}`
     }
}
class Goat extends Animal{
     speak(){
          console.log(`this is a ${this.name} and it ${this.sound}`);
     }                                                                                                                                                            
}
const goat =new Goat("goat","bleats")
console.log(goat);
goat.speak()

class parent {
     constructor(father,mother){
          this.mother=mother
          this.father=father
     }
     parent(){
          return `father:${this.father},mother:${this.mother}`
          
     }
}

const parentobj=new parent ("bon","alice")
console.log(parentobj.parent());

class child extends parent{
     constructor(father,mother,me){
          super(father,mother)
          this.me=me
     }
     family (){
          return`My father's name is ${this.father},my mother's name is ${this.mother} and my name is ${this.me}`
     }
}

const childobj =new child("bon","alice","angelina")
console.log(childobj.family());

class fruit {
     constructor (fruit){
          this.myfruit=fruit
     }
     fruit (){
          return`I love ${this.myfruit}!`
     }
}
const fruitobj =new fruit("watermelon")

console.log(fruitobj.fruit());