//arrow-function=> is a shorter way to write a function in javascript

function add(){
     console.log("hello dear");
}

const greet =()=>{
     console.log("Hello");
}

const great =(name)=>{
     console.log("Hello"+ name);
}
great("Mojisola")

// const add=(a,b)=>a+b;
// console.log(2,2);

const multiply = (a,b)=>{
     const result =a*b;
     return result;
}
console.log(multiply(4,5));


//destructing means taking values out of an array or object and storing  them in a variable easily

const fruit =["apple","banana","Mango"];

const [a,b,c]=fruit;
console.log(a);
console.log(b);
console.log(c);

//skip value

const  numbers =[10,20,30]
const [first,,second]=numbers;


console.log(first);
console.log(second);

object.destructuring
const person ={
     name:"malik is",
     age:20
}
const{name,age}=person;

console.log(name,age);

//default values
const fruits =["mango"]
const[fruit1,fruit2="Banana"]=fruits

console.log(fruit1,fruit2);

//swapping values

let x=5;
let y=10;

[x,y]=[y,x];

console.log(x);
console.log(y);

//Rest operators
const nums=[1,2,3,4,5];
const  [Firsts,...rest]=nums;

console.log(Firsts);
console.log(rest);




// //class-work

// const greet=(name)=>{
//      console.log("GM",name);
// }
// greet("pupils")

// const time=(nan)=>{
//      console.log("it is",nan);
// }
// time("12pm please")


// let pet=(meow)=>{
//      console.log("it",meow);
// }
// pet("a cat")

// let pets = (bark) => {
//   console.log("it", bark);
// };
// pets("a dog nah");

// const tim = (nan) => {
//   console.log("it is", nan);
// };
// time("what it is");



// //2
// //destructing value

// const fruit =["app","ban","Man"];

// const [a,b,c]=fruit;
// console.log(a);
// console.log(b);
// console.log(c);

// const phone = ["apple", "android", "iphone"];

// const [f,g,h] = phone;
// console.log(f);
// console.log(g);
// console.log(h);

// let height = ["tall", "short", "dwaf"];

// let [m, n, o] = height;
// console.log(m);
// console.log(n);
// console.log(o);

// const day = ["morning", "afternoon", "night"];

// const [u, v, w] = day;
// console.log(u);
// console.log(v);
// console.log(w);


// const fruits = ["carrot", "melon", "orange"];

// const [l, k, q] = fruit;
// console.log(l);
// console.log(q);
// console.log(k);


// //3
// //skip values

// const  numbers =[100,200,300]
// const [one,,two]=numbers;
// console.log(one);
// console.log(two);

// const letter=["app","bag","car"];
// const [aa,,bb]=letter;
// console.log(aa);
// console.log(bb);


// const state=["lagos","ogun","river","borno","benue"]
// const[qq,,ff,gg,mm,,]=state;
// console.log(qq);
// console.log(ff);
// console.log(gg);
// console.log(mm);


// const country = ["nigeria", "los angles", "london", "cairo", "france"];
// const [qk, , fi, gj, ml, ,] = country;
// console.log(qk);
// console.log(fi);
// console.log(gj);
// console.log(ml);

// const number = [1000000, 200000, 300000];
// const [three,five] = number;
// console.log(three);
// console.log(five);



// //4
// //object destructing
// const person = {
//   name: "john doe is",
//   age: 10,
// };
// const { name, age } = person;

// console.log(name, age);

// let  word={
//      see:"we have millons ",
//      tee:20, 

// };
// const { see ,tee }=word;


// const per = {
//   name: "muse is",
//   age: 10,
// };
// const { name1, age2 } = per;

// console.log(name, age);

// const per1 = {
//   name: "muslim is",
//   education: 400,
// };
// const { name2, age3 } = per1;

// console.log(name2, age3);

// const per2= {
//   name: "mulia is",
//   level: 500,
// };
// const { name3, age4 } = per;

// console.log(name3, age4);






// //5
// //rest operators
// const nums=[1,2,3,4,5];
// const  [Firsts,...rest]=nums;

// console.log(Firsts);
// console.log(rest);

// let num=[a,b,c];
// let [rem,...rim]=num;
// console.log(rem);
// console.log(rim);

// const nuh=[5,6,7,8]
// const [wed,...wes]=nuh;
// console.log(wed);
// console.log(wes);

// let nu=[1,2,3,4,5];
// const  [First,...res]=nums;

// console.log(First);
// console.log(res); 

// let nut = [a, b, c];
// let [ret, ...riy] = nut;
// console.log(ret);
// console.log(riy);

// //swapping values


// let x=20;
// let y=50;

// [x,y]=[y,x];

// console.log(x);
// console.log(y);

// let i=20;
// let p=50;

// [i,p]=[p,i];

// console.log(i);
// console.log(p);


// const r=10;
// const s=40;
// [r,s][s,r];
// console.log(r);
// console.log(s);

// const er=30;
// const fr=70;
// [er,fr][fr,er]
// console.log(er);
// console.log(fr);


// const ty = 30;
// const ew = 70;
// [ew, ty] [ty, ew];
// console.log(ew);
// console.log(ty);


// // //default values
// const frui=["mango"]
// const[frui1,frui2="Banana"]=frui

// console.log(frui1,frui2);


// const stat=["lagos"]
// const[stat1,stat2="anambra"]=stat

// console.log(stat1,stat2);

// let count=["ascending"]
// let[count1,count2="decending"]=count
// console.log(count1,count2);


// let places=["oshodi"]
// let [places1,places2="agege"]=stat
// console.log(places1,places2);

// let countrys=["zimbawe"]
// let[country1,countrys2="south africa"]=countrys
// console.log(country1,countrys2);





//spread operators(...);it is use to copy or expand values in an array or object

// const arr1=[1,2,3]
// const arr2 =[...arr1]
// console.log(arr2);

// //add values
// const number=[1,2,3]
// const newnumbers=[...number,4,5,6,7,8,9]
// console.log(newnumbers);

// //merge array 
// let a=[1,2]
// let b=[3,4]
// let combine=[...b,...a]
// console.log(combine);

// //copy object
// const person ={
//      name:"mojisola",
//      age:20
// }
// const newperson={... person}

// //update object
// const user={
//      name:"musiliu",
//      age:20

// };
// const userupdate ={... user,name:"malik"}
// console.log(userupdate);

// const num=[5,18,9]
// console.log(Math.max(...num));





//spread operators
let ar1=[63,64,65]
let ar2=[...ar1]
console.log(ar2);

let aq4=[30,32,34]
let av3=[...aq4]
console.log(av3);

var ae3=[20,40,60]
var ap4=[...ae3]
console.log(ae3);

//add values
 const letter=["a","b","c"]
 const newletter=[...letter,"d","e","f","g"]
 console.log(newletter);

 let mber=[1,2,3,4]
 let mber2=[...mber,4,5,6,7,8]
 console.log(mber2);

 var word=["kamoru"]
 var newword=[...word,"is a man"]
 console.log(newword);


 //merge array
 const y=[3,6,9]
 const z=[2,4,6]
 const join=[...y,...z]
 console.log(join);

let g=["a","b","c"]
let h=["f","g","h"]
let join2=[...g,...h]
console.log(join2);


var m=[11,12,13]
var n=[14,15,16]
var join3=[...m,...n]
console.log(join3);


//copy object
 const perepare= {
     name:"john",
     age:50
 }
 const newper={...perepare}
 console.log(newper);

 const per2={
     car:"BMW",
     year:2030,
 }
 const newper2={...per2}
 console.log(newper2);

 const per3={
     name:"balikis",
     age:30
 };
 const newper3={...per3}
 console.log(newper3);

 //update object 
  let user={
     name:"nasiroh",
     age:10
  }
  let userupdate ={...user,name:"jamilu"}
  console.log(userupdate);



   let user1={
     name:"faith",
     age:20
  }
  let userupdat = { ...user1, name: "jamix" };
  console.log(userupdat);

   let user2 = {
     name: "faithia",
     age: 70,
   };
   let userupdateing = { ...user2, name: "saheed" };
   console.log(userupdateing);

//2b
  const numg=[10.5,20.10,300.6]
  console.log(Math.max(...numg));

  var num =[20,30,100000]
  console.log(Math.max(...num));
  var num2 = [20, 30000000, 100000];
  console.log(Math.max(...num2));
















