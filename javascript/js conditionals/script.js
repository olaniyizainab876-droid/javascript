//control flows:conditionals/loops
//conditionals

//syntax for if statement

//  if (condition){
//      statement
//  } else{
//      statement
//  }

const age = 18;
if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("ineligible to vote");
}
//else if

const grade = 85;
if (grade >= 90) { 
  console.log("A");
} else if (grade >= 80) {
  console.log("B");
} else if (grade >= 70) {
  console.log("B");
} else if (grade >= 60) {
  console.log("C");
} else if (grade >= 50) {
  console.log("D");
} else {
  console.log("E");
}

const day = 3;
if (day == 4) {
  console.log("thursday");
} else if (day == 1) {
  console.log("monday");
} else if (day == 2) {
  console.log("tuesday");
} else if (day == 5) {
  console.log("friday");
} else if (day == 3) {
  console.log("wednesday");
} else day == "incorecct";

//switch statement

switch (true) {
  case age < 18:
    console.log("ineligible to vote");
    break;

  case age >= 18:
    console.log("eliugible to vote");
    break;

  default:
    result = "who knows";
}

switch (day) {
  case 1:
    console.log("wednesday");
    break;
  case 2:
    console.log("tuesday");
    break;
  case 3:
    console.log("monday");
    break;
  case 4:
    console.log("thursday");
    break;
  case 5:
    console.log("friday");
    break;
  case 6:
    console.log("saturday");
    break;
  case 7:
    console.log("sunday");
    break;
  default:
    console.log("anyday");
}

//TERNARY OPERATOR
//SYNTAX:condition ?iftrue :ifalse

let abletovote = age < 18 ? "ineligible to vote" : "eligible";

console.log(abletovote);

let studentGrade =
  grade >= 90
    ? "A"
    : grade >= 80
      ? "B"
      : grade >= 70
        ? "C"
        : grade >= 60
          ? "D"
          : grade >= 50
            ? "E"
            : "F";

console.log(studentGrade);

switch (true) {
  case grade >= 90:
    console.log("A");
    break;

  case grade >= 80:
    console.log("B");
    break;

  case grade >= 70:
    console.log("C");
    break;

  case grade >= 60:
    console.log("D");
    break;
    
    default:
     console.log(none);
}

let dayofweek =day < 3? "wednesday":
console.log(letweeks);

letweeks=
 letdays = 1
?"monday"

 :letdays = 2
?"tuesday"
:letdays = 3
?"wednesday"

:letdays=4
?"thursday"

:letdays=5
? "friday"
:"6";

console.log(letweeks);


//logical or sign

const number =10

if (number < 20 && number > 5 &&number === 18){
     console.log("number is betwen 5 and 20")
} else if (number >50 || number >15) {
     console.log("number is between 6 and 14");
} else {
     onsole.log("who");
}

