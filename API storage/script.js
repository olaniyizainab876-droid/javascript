// //web storage:it allow browser to stores data key value pairs locally in the user's browser

// //it has 2 main types 
// //(1)localstorage:it save data in the browser event after you close and reopen the browser
// //(2)session storage:it saves data only for the current and dissappers when the tab is closed

// //examples of local storage:
// //save data
// localStorage.setItem("name","malik")
// console.log("Data saved");

// //get or retrieve data
// const storedName =localStorage.getItem("name")
// console.log(storedName);

// //update data 
// localStorage.setItem("name","micheal")
// console.log(localStorage.getItem("name"));

// //remove data 
// localStorage.removeItem("name",)
// console.log(localStorage.getItem("name"));

// //clearAll data
// localStorage.setItem("a","1")
// localStorage.setItem("b","2")
// localStorage.clear();


// console.log(localStorage.getItem("a"));

// localStorage.setItem("age",25)
// console.log(localStorage.getItem("age"));


// //wrong way to store object with local storage
// const  user ={name:"bola"}
// localStorage.setItem("user",user)
// console.log(localStorage.getItem("user"));

// const users ={name:"Alice",age:22}

// localStorage.setItem("users",JSON.stringify(user))
// console.log(users);
// const storedUser =JSON.parse(localStorage.getItem("users"))
// console.log(storedUser);

// //array 
// const fruits =["apple","mango"]
// localStorage.setItem("fruits",JSON.stringify(fruits))
// const data =JSON.parse(localStorage.getItem("fruits"))
// console.log(data);


// //class-work
// //save data
// localStorage.setItem("sentence", "i am a muslimah")
// console.log("data saving ...");

// //retrive data
// const getname =localStorage.getItem("sentence")
// console.log(getname);

// //update data
// localStorage.setItem("sentence","i am a muslim")
// console.log(localStorage.getItem("sentence"));

// //save data
// localStorage.removeItem("sentence")
// console.log(localStorage.getItem("sentence"));

// //2

// //save data
// localStorage.setItem("word", "laugh")
// console.log("data saving ...");

// //retrive data
// const gatname =localStorage.getItem("word")
// console.log(gatname);

// //update data
// localStorage.setItem("word","wayword")
// console.log(localStorage.getItem("word"));

// //save data
// localStorage.removeItem("word")
// console.log(localStorage.getItem("word"));

// //3

// //save data
// localStorage.setItem("world", "wide")
// console.log("data saving ...");

// //retrive data
// const getiname =localStorage.getItem("world")
// console.log(getiname);

// //update data
// localStorage.setItem("world","widing")
// console.log(localStorage.getItem("world"));

// //save data
// localStorage.removeItem("world")
// console.log(localStorage.getItem("world"));

// //4

// //save data
// localStorage.setItem("sent", "paying")
// console.log("data saving ...");

// //retrive data
// const getnamein =localStorage.getItem("sent")
// console.log(getnamein);

// //update data
// localStorage.setItem("sent","receive")
// console.log(localStorage.getItem("sent"));

// //save data
// localStorage.removeItem("sent")
// console.log(localStorage.getItem("sent"));

// //5

// //save data
// localStorage.setItem("send", " I muslimah")
// console.log("data saving ...");

// //retrive data
// const getnameing =localStorage.getItem("send")
// console.log(getnameing);

// //update data
// localStorage.setItem("send","I muslim")
// console.log(localStorage.getItem("send"));

// //save data
// localStorage.removeItem("send")
// console.log(localStorage.getItem("send"));


// //object
// const quiz = { name: "zayd", age: 10 };

// localStorage.setItem("quiz", JSON.stringify(quiz));
// const storedquiz = JSON.parse(localStorage.getItem("quiz"));
// console.log(storedquiz);

// //2
// const compete = { name: "hasssan", age: 30 };

// localStorage.setItem("compete", JSON.stringify(compete));
// const stored = JSON.parse(localStorage.getItem("compete"));
// console.log(stored);

// //3
// const cup = { name: "muiz", age: 90 };

// localStorage.setItem("cup", JSON.stringify(cup));
// const storing = JSON.parse(localStorage.getItem("cup"));
// console.log(storing);
// //4
// const consol = { name: "fola", age: 5 };

// localStorage.setItem("consol", JSON.stringify(consol));
// const store = JSON.parse(localStorage.getItem("consol"));
// console.log(store);

// //5
// const quite = { car: "camry", year: 10 };

// localStorage.setItem("quite", JSON.stringify(quite));
// const storedquite = JSON.parse(localStorage.getItem("quite"));
// console.log(storedquite);

// //array
// const fruit = ["orange", "water mango"];
// localStorage.setItem("fruit", JSON.stringify(fruit));
// const dat = JSON.parse(localStorage.getItem("fruit"));
// console.log(dat);

// //2
// const color = ["orange", "white"];
// localStorage.setItem("color", JSON.stringify(color));
// const data1 = JSON.parse(localStorage.getItem("color"));
// console.log(data1);

// //3

// const car = ["camry", "lexus"];
// localStorage.setItem("car", JSON.stringify(car));
// const data2 = JSON.parse(localStorage.getItem("car"));
// console.log(data2);

// //4
// const state = ["osun", "ogun"];
// localStorage.setItem("state", JSON.stringify(state));
// const data3 = JSON.parse(localStorage.getItem("state"));
// console.log(data3);

// //5
// const country = ["U.S.A", "white korean"];
// localStorage.setItem("country", JSON.stringify(country));
// const data4 = JSON.parse(localStorage.getItem("country"));
// console.log(data4);

//session storage:it saves data only for the current tab and it dissappears when the tab is closed
//examples
//save data
sessionStorage.setItem("username","lawal")
console.log("username saved in sesssionstorage");

const open = sessionStorage.getItem("open")
console.log(open);

//update data
sessionStorage.setItem("username","john")
console.log(sessionStorage.getItem("username"));

//remove data
sessionStorage.removeItem("username")
console.log(sessionStorage.getItem("username"));

sessionStorage.setItem("a","1")
sessionStorage.setItem("b",2)

sessionStorage.clear
console.log(sessionStorage.getItem("username"));

//object 
//object
const quiz = { name: "zayd", age: 10 };

sessionStorage.setItem("quiz", JSON.stringify(quiz));
const storedquiz = JSON.parse(sessionStorage.getItem("quiz"));
console.log(storedquiz);

 color = ["orange", "white"];
sessionStorage.setItem("color", JSON.stringify(color));
const data1 = JSON.parse(sessionStorage.getItem("color"));
console.log(data1);



















