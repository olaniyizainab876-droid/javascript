//A js string-is a primitive datatype used to represent textual data
//string-is a sequence of characters enclosed in quotes. 
 let double ="hello world!" //double quotes
 const single ='Hello world!' //single quotes
 const back =`Hello world!`//backtick

 let constructor = new String("Hello world!")
 console.log(constructor);

 console.log(constructor.length);
console.log(constructor[1]);
console.log(constructor.charAt(4));
// B. string immutability(non mutating: because it cannot be changed directly)
constructor =constructor.slice(1)
console.log(constructor);
constructor ="M"+constructor
console.log(constructor);

// c.string concatination it is used to merge two or more strings together.

let first ="hello"
let second="world"

let result = first+ " " + second
console.log(result);

const concat = first.concat(" ",second)
console.log(concat);
 

//D.template literals
let name="fawaz"
let age = 12
let sentence = `My name is ${name} and i am ${age} years old`;
console.log(sentence);

const message  =`Hello
welcome
to js`
//multi-line strings

//E.common js strings methods
//1.to uppercase()-used to converts text to uppercase

console.log(constructor.toUpperCase());
//2.to lowecase()-used to converts text to lowercase
console.log(constructor.toLowerCase());

//3.trim()-used to remove whitespaces before and after characters in a string

let trimconstructor ="hey "
console.log(trimconstructor);
console.log(trimconstructor.length);

const trim =trimconstructor.trim()
console.log(trim);
console.log(trim.length);

console.log(constructor.trim());

//(i)-trimstart-trim whitspace at the beginning of the characters in a string
console.log(trimconstructor.trimStart());
console.log(trimconstructor.trimStart().length);

//(ii)-trimEnd-trims whitespace at the end of the characters in a string
console.log(trimconstructor.trimEnd());
console.log(trimconstructor.trimEnd().length);

//4.includes()-it is used to check if a string contains a valueand it return a boolean value
const include ="javascript is so fun"
console.log(include.includes("fun"));
console.log(include.includes("soo"));

//5.indexof()-it is use to find the first position of a substring

console.log(include.indexOf("is"));
console.log(include.indexOf("iss"));

//6.slice()-used to extract a portion of a string
console.log(include.slice(0,10));

//7.substring()-similarly to slice,it is used to extract portion of a string,but it does not support negative values.
console.log(include.substring(11,13));
//8.replace()-use to replace part or all of a string with another values 
const replace = "i love java"
const replaceresult =replace.replace("java","javascript Es6");
console.log(replaceresult);

const r ="hey"
console.log(r.replace("hey","hello"));
//9.split()-it is used to convert a string into an array
const fruit ="apple,banana,orange,lemon"
let fruits=fruit.split(",")
console.log(fruits);


//charAt()-used to access character at a specific index,it does not support negative index
const char ="javascript"
console.log(char.charAt(3));
//11.concat()-used to add,joinor merge,two or more string together

const _name ="micheli"
const _age =90

let userInfo =_name.concat 




//F.Escape characters-they allow special characters inside a string

const word ="He is a \"fool"  //using double quotes inside a string with double quote  
console.log(word);

const single1 ='I\m a girl' //using a single quote inside a string with double quote
console.log(single1); 

const back2 ="this is a backslash - \\" //writing blackslash in a string
console.log(back2);

const newline ="male\n female" //adding characters in a string to a new line
console.log(newline);

const tab ="New \t tab"//it add a tab like space where specified
console.log(tab);

//G.string comparison:
console.log("apple" ==="apple");
console.log("Apple"==="apple");

//H.iteration through strings
let loopword ="Hello"
for (let i=0; i<loopword.length; i++){
     console.log(loopword[i]);
}

for (let char of loopword){
     console.log(char);
}

//I. Converting other data types to string

let num =123
console.log(typeof num)

const str= String(num)
console.log(str);
console.log(typeof str);

let number=345
const tostr =number.toString()
console.log(tostr);


const capitalize =(word) =>{
     return word.charAt(0).toUpperCase()
}
console.log(capitalize("javascript"));
 function isGmail(email){
     return email.includes("@gmail.com")=== true?"yes,it does":"No,it doesn't"
 }

 console.log(isGmail("ola@gmail.com"));
 console.log("ola");

function hideNum (num){
     let firstNum =[0]
     let lastNum =num[num.length -1]
     let hidden ="*".repeat(num.length -2)

     let result=firstNum.concat(hidden,lastNum)
     return result;

}
console.log(hideNum("08123456789"));


 
// let firstusername="ZAINAB"
// let secondusername="OLANIYI"
// let randomNumber=12345

// let result=firstusername+" " +secondusername +randomNumber+" "
// console.log(result);

// console.log(firstusername.toLowerCase);
 
// // const concat=firstusername.concat(" ",secondusername,randomNumber,)

let person={
     "full name":"zainab"
}
console.log( person["full name"]);

let phone = {
  brand: "Samsung",
  call: function () {
    
  },
};
 console.log("Calling...");









