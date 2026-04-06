//type of loop
//for loop

const fruits = ["apple", "banana", "mango"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

//start -->initialization i -> check condition ->run code ->increament i ->Repeat until condition is met

//while loop
//while(condition){
//block of code
//}


let i=0;
while (i < 5) {
     console.log(i)
     i++;
     
}

let a=0

while(a < fruits.length){
     console.log(fruits[a]);
     a++;
}

//for ...of loop

for(const fruit of fruits){
     console.log(fruit);
}

//for ...in loop

const user ={
     name:"aliyu",
     age:25,
     country:"nigeria"
}
for (const key in user)
     console.log(key,user[key]);


// simple syntax for function 

function functionname(){
          //code to excecute
}

function greet(){
     console.log("hello cohort 8");
}

greet()

//function with parameter 
function greetuser(name){
     console.log("Hello "  + name);
}

greetuser("zainab")
greetuser("micheal")

//functions with retun values

function addnumber(a,b ){
     return a+b
}

let result = addnumber(5,3)

console.log(result);

//type of function

//function decleration :A function  that is defined using the function keyword and can be called before it is defined in the code

 function multiply(y,z){
     return y*z
 }
 console.log(multiply(4,5));
 //function Expression:a function that can be stored inside a variable

 //const functionName= function(){}

 const divide =function(a,b){
     return a/b;
 }

     console.log(divide(10,2));
     //arrow function:a shorter syntax for writing functions
     //const functionName =() =>{}
          const square = (x) =>{
               return x*x
          }
          console.log(square(5));



          function add (a,c){
               return a+c

          }
          console.log( add(3,6));

          function substract(d,n){
               return d-n
          }
          console.log(substract(9,7));


          const divide1=function(s,w){
               return s+w
          }
          console.log(add(20,2));


       const divide2 = function(q,m) {
          return q-m
       }
       console.log(divide2(9-5));





       //



          
               
          
