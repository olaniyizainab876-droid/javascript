//objects in array: object is a data type that consist of the collection of key value pairs that represent a single thing with properties and behaviors.

const students = {
  firstName: "micheal",
  lastName: "ajale",
  email: "michealajala@gmail.com",
  grade: "A",
  isMale: true,
  coursetaken: ["html", "css", "js"],
};
//  how to access to object
//(1)dot(.) notation
console.log(students.isMale);
//(2)bracket notation:
console.log(students["email"]);
console.log("first course is", students.coursetaken[0]);

const propertytoaccess = "firstName";
console.log(students[propertytoaccess]);
//  console.log(students.propertytoaccess);
students.isgood = false;
console.log(students);
delete students.coursetaken;
console.log(students);

console.log(students.isMale ? "yes" : "no");

students.NIN = 490900000023434459;
console.log(students);
const keys = Object.keys(students);
console.log(keys);

const value = Object.values(students);
console.log(value);

const objlength = Object.keys(students).length;
console.log(objlength);
const cohort8 = {
  NO: 3,
  Names: ["micheal", "zainab", "fawaz"],

  greet: function () {
    console.log("good morning" + this.Names[1]);
  },
};
cohort8.greet(1);

const calculator = {
  Names: "my calculator",
  add: function (a, b) {
    console.log(a + b);
  },
};

calculator.add(2, 3);

const car = {
  brand: "toyata",
  speed: 0,
  fuelLevel: 100,

  accelerate: function (value) {
    this.speed = this.speed + value;
    this.fuelLevel = this.fuelLevel - 50;

    console.log(`speed is: ${this.speed} and fuel level is ${this.fuelLevel}`);
  },
};
car.accelerate(40);

const user = new Object({ age: 12, isAstudent: true });
user.name = "mary"; //add elements in an objects
user.age = 30; //update an existing element in an object
delete user.age; //delete an element from the object
console.log(user);

console.log(Object.entries(user));
console.log(Object.keys(user));
console.log(Object.values(user));
for (let k in user) {
  console.log(k, user[k]);
}
const { isAstudent, name } = user; //destructuring

console.log(isAstudent);
console.log(name);
console.log(user);

const cohort = {
  name: "micheal",
  age: 30,
  gender: "male",
  isAstudent: true,
};
Object.freeze(cohort); //cannot update objects that have been frozen
// cohort.name ="zainab"
// delete cohort.age
const sealedobject = {
  name: "zainab",
  age: 45,
  gender: "female",
  isstudent: true,
};
Object.seal(sealedobject);
sealedobject.cohort = "cohort8";
sealedobject.age = 66;
console.log(sealedobject);

let animals = {
  name: "goat",
  age: 30,
  children: 5,
};
animals.gender = "female";
animals.name = "lion";
delete animals.children;
console.log(animals);

Object.freeze(animals);
animals.name = "girrafe";
Object.seal(animals);
animals.age = "60";

console.log(Object.entries(animals));
console.log(Object.keys(animals));
console.log(Object.values(animals));


