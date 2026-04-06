import multiplynum, {dividenum,addnum} from "./script2.js"



//template literals
//basic strings
const person= `quit the job`
console.log(person);
//string interpolation
let car="BMW"
let year=2017
let txt=`mr fola car is${car} and it is made in year ${year}`
console.log(txt);

//multi line strings
let rhyme=`money
make 
man 
mad`
console.log(rhyme);

let word =`<h1>my ${car} is the best</h1>`
document.body.innerHTML=word
console.log(word);

console.log(addnum(10,5));
console.log(dividenum(10,5));


console.log(multiplynum(10,50));


