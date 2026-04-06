//ARRAY:array is a data structures used to store multiples values in a single variables instead of creating many seprate variables you place related values together in one ordered list

//examples
let fruits =["banana","apple","orange"];
console.log(fruits);

//each value have a position called index.array index start with (0 upward)

//array method
// 1. push method:add a new element to the end of an array
//examples
let fruit = ["banana", "apple"];
fruit.push("orange");
console.log(fruit);

// 2. pop method:remove the last element in an array
//examples
let color=["white","yellow","green"]
color.pop()
console.log(color);
  

// 3. shift method:it remove the first  element from an array 

//examples
const letter = ["A", "B", "C", "D"];
letter.shift();
console.log(letter);

let name =['apeke','ayinke','agbeke']
name.shift();
console.log(name);

// 4. unshift is use to add an element to the beginningof an array

let name1 = ["apeke", "ayinke", "agbeke"];
name.unshift();
console.log(name1);

// 5. slice method:it extract part of an array and return a new array
//example
let number=[1,2,3,4,5];
let result=number.slice(1,4)
console.log(result);

const fruites = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
const good = fruites.slice(2);
console.log(good);


// 6. splice method:this add or remove element anywhere in an array.
//examples
let num =[1,2,3,4,5];
num.splice(1,3);
console.log(num);

let phone=["iphone","android","smartphone"];
phone.splice(1,2);
console.log(phone);


//  7. map method:it is arraymethod used to create a new array by transforming each element of an existing array

//examples
let noms =[1,2,3]
let apply =noms.map(function(num){
     return num *2
})
console.log(apply);

let names =["zainab","micheal","fawaz"]
let nick = names.map(function(name){
     return name.toUpperCase();
})
console.log(nick);
// 8. reduce method:combines the array into a single values

//examples

let micheal=[1,2,3,4,5];
let total =micheal.reduce(function(sum,num){
     return sum-num;
},0)
console.log(total);




//class-work

//push method
   let clas =["jss1","jss2","jss3"];
   clas.push("ss1");
   console.log(clas);
   //pop method
   let country =["nigeria","gana","france"];
   country.pop();
   console.log(country);
   //shift method
   const state =["ogun","lagos","river"];
   state.shift()
   console.log(state);
   //slice method
   let language =["hausa","yoruba","igbo"];
    let  res =language.slice(1,2)
    console.log(res);
    //splice method
    let gadgets = ["laptop", "charger", "speaker"];
    gadgets.splice(1, 1);
    console.log(gadgets);
    //map method
    let nom = [1, 4, 2];
    let apple = nom.map(function (nom) {
      return nom * 2;
    });
    console.log(apple);

    //reduce method
    let oranges = [1, 4, 5,7];
    let totals = oranges.reduce(function (sum, num) {
      return sum-num;
    }, 0);
    console.log(totals);

    let a=10
    let b=5
    console.log(a-b);






    //miltating methods:this are array method that changes the original array.eg pop,push,shift,unshift,sort,reverse,copywithin,.


    //non-mitating methods:this are array method that do not change the original array,a new array is created instead.eg map,reduce,concat,fill,at,indexof,last indexof,lastindexof.


    //9. sort():it is  used to rearrange  an array in either assending or desending order.examples:
//desending order
    const mynumber = [2,3,4,5,6,7,8,9,0,1]
    console.log(mynumber.sort());

//assending order
    mynumber.sort((a,b)=>b-a )
    console.log(mynumber);
//it is use to sort letter from capital to small letter
    let frut =["banana","Apple","Orange"]
    frut.sort()
    console.log(frut);

    const user = [
 {name: "zainab", age: 12},
 {name: "micheal",age :10},
 {name: "fawaz",age:14}

    ]
    user.sort ((a,b)=> b.age-a.age)
    console.log(user);

    // 10. reverse():used to reverse in place from (5-1)
    const mynumbers =[1,2,3,4,5]
    mynumbers.reverse()
    console.log(mynumbers);


    // 11. fill(target,start,end):it is used to calculate all orr part of an array with a static value.
    const fillar =[1,2,3,4];
    fillar.fill(7,2,3)
    console.log(fillar);
// 12.copywithin :it is used to copy part of an array to another location within the same array
//example 
const copyarr =["apple","mango","watermelon","pawpaw","pear","gardenegg"]

copyarr.copyWithin(2,3)
console.log(copyarr);

//13. concat():it is used to create a new array by marging (concatening) existing arrays.examples
const cohort8 =["fawaz","zainab","micheal"]
const cohort7 =["basit","aishat","segun"]
 const cohort =cohort7.concat (cohort8)
console.log(cohort);


//14. at()-it is used to access element by their index,it support negative element
//examples:
const atarr = [10,20,30,40]
console.log(atarr.at(1));

const atarrr = [10, 20, 30, 40];
console.log(atarrr.at(-2));

// 15. indexof(index,startfrom)-usedto find the first  occurance of a given element in an array,it is case sensetive
//examples
const indexar =[2,3,4,7,8,5,2,1,9,7]
console.log(indexar.indexOf(2));

const indexars = [2, 3, 4, 7, 8, 5, 2, 1, 9, 7];
console.log(indexars.indexOf(6));

const indexstr =["apple","banana","pineapple","orange",]
console.log(indexstr.indexOf("apple"));


//16.lastindexof(index,startfrom)-usedto find the last  occurence of a given element in an array,it is case sensetive
   console.log(indexar.lastIndexOf(1));
   console.log(indexstr.lastIndexOf("pineapple"));


   // 17.includes()-it is used to check whether an arrray contain a certain element ,it returns a boolean value.it is case sensetive
   //examples
   const includearr =["rice","beans","dabinu","corn"]
   console.log(includearr.includes("beans",3));


   // 18.tostring()-used to convert an array into a comma seperated string representattion of its element
   console.log(includearr.toString());

   const nums =[1,2,[3,5],4]
   console.log(nums.toString());

   //on array creation and conversion 
   //19. array.from(),Array of -

   Array.from("hello") //["h","e","l","l","o"]  ----->convert from iterable or array-like objects

    Array.of(1,2,3) //[1,2,3]  ----> from arguement


   // 20. array






//    const users =[
//     id=
//    ]


   //objectId

   //21. findindex (find the index in the array )
//    const v =users.findIndex((users) => user.id === 3)
//    console.log(v);


   //22. for each()-array.forEach((element,index, array) => {})

    let fruto =["banana","orange","watermelon","pineapple"]
    fruto.forEach((fruit,index) =>{
        console.log();
    })

    // 24.every()-check if the element in the array satifies your conditions --> array.every ((element) => {return condition}):


    const pass=["quwexq","sdfgf"]
    const validpass =pass.every(pas=> pas.length >=6)
    console.log(validpass);

    
    // 25.some()-check if the element in the array satifies your conditions --> array.some ((element) => {return condition}):
    // const invalidpass =pass.some(pas=>pas.length>= )


          










    const letters =["a","b","c","d","e"]
     const goods =letters.slice(1,4)
     console.log(goods);
     console.log(letters);
  const remove =letters.splice(2,1)
  console.log(remove);

  console.log(letters);

  letters.splice(2,0,"x","y");
  console.log(letters);

  const numes =[3,7,10,7,2];
  console.log(numes.includes(10));

  console.log(numes.indexOf(7));
  console.log(numes.lastIndexOf(7));

console.log(numes.find(num=>num >6));
console.log(numes.findIndex(num=>num>6));
console.log(numes.some(num=> num% 2 === 0));
console.log(numes.every(num =>num >0));

const prices =[100,50,25,10]
const priceswithtax =prices.map(price => price*1.075)
console.log(priceswithtax);
const expensive =prices.filter(price=>price>=50)
console.log(expensive);
const totali =prices.reduce((sum,price) => sum+price,0)
console.log(totali);
const resultes =prices
.filter(price =>price >=50)
.reduce((sum,price) =>sum+price,0)
console.log(resultes);

let nu=[10,2,1,20]
nu.sort((a,b) =>a-b)
console.log(nu);
nu.sort((a,b)=>b-a)
console.log(nu);

let fru=["banana","apple","mango"]
fru.sort((a,b)  =>a.toLocaleLowerCase().localeCompare(b.toLocaleLowerCase()
))
console.log(fru);


const students=[
    { name:"ada",score:91},
     { name:"ben",score:55}, 
     { name:"chi",score:78},
      { name:"dan",score:55}
]

const namese = students.map(students => students.name)
console.log(namese);

const get =students.filter(students => students.score >= 60)
console.log(get);
const studentss =students.find(studentss => studentss.score ===55);
console.log(studentss);

const average =students.reduce((sum,students) => sum +students.score,0)/ students.length
console.log(average);
  

students.sort((a,b) => a.score-b.score);
console.log(students);

students.sort((a,b) => a.name.localeCompare(b.name))
console.log(students);




   






    




    
