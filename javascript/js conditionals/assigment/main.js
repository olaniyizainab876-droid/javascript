let number1 = 10;
if (number1 > 0) {
  console.log("positive");
} else if (number1 < 0) {
  console.log("negative");
} else {
  console.log("zero");
}
let number2 = -4;
switch (true) {
  case number2 > 0:
    console.log("positive");
    break;
  case number2 < 0:
    console.log("negative");
    break;
  default:
    console.log("zero");
}
let number3 = 0;
let result1 = number3 > 0 ? "positive" : number3 > 0 ? "negative" : "zero";
console.log(result1);

let temperature = 30;
if (temperature > 20) {
  console.log("hot");
} else if (temperature >= 15 && temperature <= 5) {
  console.log("warm");
} else {
  console.log("cold");
}
// let temperature2=30;
switch (true) {
  case temperature < 30:
    console.log("hot");
    break;
  case temperature > 20 && temperature >= 30:
    console.log("warm");
    break;
  default:
    console.log("cold");
}
let weather = temperature > 50 ? "hot" : temperature <= 20 ? "warm" : "cold";
console.log(weather);

let username="admin"
let password ="1234"

if (username ==="admin" && password === "1234") {
     console.log("logged");
} else{
     console.log("unlogged");
}

switch (true) {
     case username === "admin" && password === "1234":
          console.log("logged");
          break;

     default:
          console.log("unlogged");
}

 let login = username ==="admin" && password ==="1235"
                    ?"logged"
                    :"unlogged"
                    console.log(login);

  let number =15;
  if(number % 3 === 0 && number % 5 === 0){
    console.log("divided by 3 and 5");
  } else {
    console.log("not divided by 3 and 5");
  }

  switch(true){
    case number % 3=== 0 && number % 5 === 0:
      console.log("divided by 3 and5");
      break;
      
      default:
        console.log("not divided by 3 and 5");
  }

  let result2= number % 3 === 0 && number %5 === 0
            ?"divided by 3 and 5"
            :"not divided by 3 and 5"

            console.log(result2);

    let role1 ="editor";
    if (role1 ==="admin"){
      consoleif (role1 === "admin") 
  console.log("Full access");
} else if (role1 === "editor") {
  console.log("Edit access");
} else if (role1 === "viewer") {
  console.log("View only");
} else {
  console.log("No access");
    }

    let role2="admin"
    switch (role2) {
  case "admin":
    console.log("Full access");
    break;

  case "editor":
    console.log("Edit access");
    break;

  case "viewer":
    console.log("View only");
    break;

  default:
    console.log("No access");
    }

 let role ="viewer"

let access ="view only"
  role === "admin"
    ? "Full access"
    : role === "editor"
      ? "Edit access"
      : role === "viewer"
        ? "View only"
        : "No access";

console.log(role);


let light = "green";

if (light === "red") {
  console.log("Stop");
} else if (light === "yellow") {
  console.log("Get ready");
} else if (light === "green") {
  console.log("Go");
} else {
  console.log("wrong");
}
let light2 ="yellow"

switch (light2) {
  case "red":
    console.log("Stop");
    break;

  case "yellow":
    console.log("Get ready");
    break;

  case "green":
    console.log("Go");
    break;

  default:
    console.log("wrong");
}


let light3="red"

let action =
  light === "red"
    ? "Stop"
    : light3 === "yellow"
      ? "Get ready"
      : light3 === "green"
        ? "Go"
        : "wrong";

console.log(action);
      
