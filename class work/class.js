// const user= prompt("ur name pls")
// const age = Number(prompt("ur age pls"));
// // const age2=prompt("ur nxt age")

// console.log(`hello ${user} you are ${age} next  year you will be ${age + 1} yrs old`);


let studentName="bola"
let mathscore=30;
let englishscore=60;

let average=(mathscore+englishscore)/2
console.log("studentName",studentName);
console.log("average",average);

for (let i=1;i<=20;i++)
     console.log(i);

let number =15
if(number %3===0){
     console.log("Fizz");
} if(number %5 === 0){
     console.log("Buzz");
} if (number %5 === 0 && number %3 === 0){
     console.log("FizzBuzz");
}else{
     console.log("wrong");
}

let number2=15
switch(number2%3){
     case 0:
     console.log("even");
     break;
     case 1:
     console.log("odd");
     break;
     default:
          console.log("incorrect");

}

function calculateArea(length,width){
     return length*width;
}
let result=calculateArea(5,4);
console.log(result);

let button =document.getElementById("btn")

button.onclick=function(){
     document.getElementById("title").textContent="welcome to javascript"
}


const prices=[100,200,300,400]

let price=prices.map(function(pri){
      return pri *1.1
})
console.log(price);



let price2=prices.reduce(function(pri){
     return pri
})
console.log(price2);

let car={
     brand:"toyota",
     model:"ford",
     year:2020,

 getInfo:function(){
     return` ${car.brand} ${car.model} - ${this.year}`
 } 
}
console.log(car.getInfo());


function hidemail(mail) {
  let first = "jo";
  let last = "th@gmail.com";
  let hidden = "*".repeat(mail.length - 0);

  let result = first.concat(hidden, last);
  return result;
}
console.log(hidemail("johnsmith"));


function getuserData(){
     return Promise((resolve,reject)=>{
          setTimeout(()=>{
               resolve("user data loaded")
          },2000)
     })
}
async function userdata(params) {
     
}

// function convertToNumber






