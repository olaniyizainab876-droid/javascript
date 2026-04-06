//Asynchronous programming is a programming approach that allows a program to start a task and continue executing other task before the first task is completed



// setTimeout(() =>{
//      console.log("task finished");
// },5000);
// console.log("start");

// setTimeout(() =>{
//      console.log("First task");
// },3000);

// setTimeout(() =>{
//      console.log("second task");
// },1000);

// console.log("end");


// console.log("start");
// setTimeout(() =>{
//      console.log("go");
// },1000);
// console.log("end");

// console.log("start");
// setTimeout(()=>{
//   console.log("come");   
// },2000);
// console.log("end");

// console.log("start");
// setTimeout(() =>{
//      console.log("went");
// },1000)
// console.log("end");


// console.log("start");
// setTimeout(() => {
//   console.log("up");
// }, 50000);

// console.log("end");

// console.log("start");
// setTimeout(() => {
//   console.log("down");
// }, 1000);
// console.log("end");



// function pray(name,callback){
//      console.log("fajr"+name);
//      callback();
// }
// function sollahtime() {
//      console.log("pray!!!");
// }
// pray("zainab",sollahtime)


// function call(name,callback){
//      console.log("my"+name);
//      callback(call);
// }
// function pick(){
//      console.log("please");
// }
// call("number",pick)

// console.log("Starting");
// let name = "John";
// let greeting = `Hello, ${name}!`;
// console.log(greeting);
// console.log("Ending");

// console.log("Starting");
// let name2 = "racheal";
// let greeting2 = `Hi, ${name2}!`;
// console.log(greeting2);
// console.log("Ending");

// console.log("Starting");
// let name3 = "wassup";
// let greeting3 = `niggle, ${name3}!`;
// console.log(greeting3);
// console.log("Ending");


// console.log("start");
// function stop (){
//      for(let f=0; f<3000; f++){}
//      console.log("done starting");
// wait()
// console.log("done");
// }


// console.log("star");
// function wait (){
//      for(let q=0; q<9000; q++){}
//      console.log(" waitiny");
// }
// wait()
// console.log("ending");


// console.log("starter");
// function wait() {
//   for (let l = 0; l < 8000; l++) {}
//   console.log(" waited");
// }
// wait();
// console.log("endinf");


// console.log("star it");
// function wait() {
//   for (let u = 0; u < 7000; u++) {}
//   console.log(" wait it");
// }
// wait();
// console.log("endit");


// console.log("stared");
// function wait() {
//   for (let v = 0; v < 5000; v++) {}
//   console.log(" waited");
// }
// wait();
// console.log("ended");


















//asychronous callback function:it is used to pass an argument to another function to excute later

// function greet(name,callback){
//      console.log("hello"+name);
//      callback();
// }

// function sayBye(){
//      console.log("goodBye");
// }

// greet("Abass",sayBye)

// function greet(name, morningCallback, eveningCallback) {
//      console.log("hello"+ name);
//      morningCallback()
//      eveningCallback()
// }

// function morning(){
//      console.log("good morning");
// }
// function evening(){
//      console.log("good evening");
// }

// greet("zainab",morning,evening)


// console.log("start");
// function wait (){
//      for(let i=0; i<1000; i++){}
//      console.log("done waiting");
// }
// wait()
// console.log("end");



// function favoritefruit(fruit,callback){
//      console.log("your favorite fruit is" + fruit);
//      callback(fruit);
// }

// function fruitResponse(fruit){
//      console.log("I also like" + fruit +"!");
// }
// favoritefruit("mango",fruitResponse);





//callback hell happens when we have to many functions inside functions(too many nested callback)it make the code messy and hard to read

//example

//example

setTimeout(()=>{
     console.log("step1");
     setTimeout(()=>{
          console.log("step1");
          setTimeout(()=>{
               console.log("step1");
               setTimeout(()=>{
                    console.log("step1");
               },1000)
          })
     })
})

//instead of the way above,to avoid getting our code messy,we should go for the style blow.
function step(){
     console.log("step1");
}

function step2(){
     console.log("step2");
}


//promise is a way in javascript to handle something that will finish later it represent a future result either success or failure
 //states of promise:(1)pending (2)approve (3)reject



//  const mypromise = new Promise((resolve,reject)=>{
//      setTimeout(() =>{
//           resolve("food is not  ready")
//      },2000)
//  })
//  mypromise
//  .then((result)=>{
//      console.log(result);
//  })
//  .catch((error)=>{
//      console.log(error);
//  });


// const mypromise = new Promise((resolve,reject)=>{
//      const success= false;
//      setTimeout(( )=>{
//           if(success){
//                resolve("task successful");
//           }else{
//                reject("task failed")
//           }
//      },2000)
// })

// mypromise
// .then((result)=>{
//      console.log("success",result);
// })
// .catch((error)=>{
//      console.log("ERROR",error);
// })


const mpromise = new Promise((resolve, reject) => {
  const successed = true;
  setTimeout(() => {
    if (successed) {
      resolve("done and dusted");
    } else {
      reject("undone and dusted");
    }
  }, 1000);
});

mpromise
  .then((result) => {
    console.log("doned", result);
  })
  .catch((error) => {
    console.log("Ero", error);
  });

  const mipromise = new Promise((resolve, reject) => {
    const successed = false;
    setTimeout(() => {
      if (successed) {
        resolve("done and dusted");
      } else {
        reject("undone and dusted");
      }
    }, 4000);
  });

  mipromise
    .then((result) => {
      console.log("doned", result);
    })
    .catch((error) => {
      console.log("Ero", error);
    });

     const prom = new Promise((resolve, reject) => {
       const success = false;
       setTimeout(() => {
         if (success) {
           resolve("thuth");
         } else {
           reject("false");
         }
       }, 3000);
     });

     prom
       .then((result) => {
         console.log("trusy", result);
       })
       .catch((error) => {
         console.log("falsy", error);
       });


        const prom2 = new Promise((resolve, reject) => {
          const right = false;
          setTimeout(() => {
            if (right) {
              resolve("right!!!");
            } else {
              reject("wrong!!!!");
            }
          }, 2000);
        });

        prom2
          .then((result) => {
            console.log("bravo", result);
          })
          .catch((error) => {
            console.log("bulshit", error);
          });

          
           const prom3 = new Promise((resolve, reject) => {
             const source = true;
             setTimeout(() => {
               if (source) {
                 resolve("done");
               } else {
                 reject("undo");
               }
             }, 7000);
           });

           prom3
             .then((result) => {
               console.log("doned", result);
             })
             .catch((error) => {
               console.log("Erroring", error);
             });



             //consuming a promise
             //then(it runs when a promise is resolve or successfull)
             //catch(it runs when a promise is rejected {error} )
             //finally(it runs for either success or failure)


             //chaining of promise:chaining lets you run multiple async steps in order.where each step depend on the previous one.

            //  dostepA()
          //  .then((avalue)=>{
            //     return dostepB(avalue)//return a promise (or a value)

            //  })
              


             //note:if you return a promise,the next .then()waits for it.also,if you return a plain text,then next  .then()will receive it immediately

        //another name for asyn is  call-stack 
        //event loop is the engine behind asyn program
        //compont of event loop
        //call stack-iswhere code run immediately
        //web Api(FRONT END) or node API(BACK END)-
        //MACRO TASK QUE-IT IS THE COMPEX TASK QUE ALWAY RUN BEFORE THE MICRO
        //MICRO TASK QUE-
        
        
        console.log("start");

    


  //example of chaining in promise

  function dostepA(){
    return new Promise((resolve) => {
      setTimeout(()=>{
        console.log("done with step A");
        resolve("Data from A") //this particular value is passed to the next .then()
      },1000)
      
    })
  }
  function dostepB(avalue){
        return new Promise((resolve) => {
      setTimeout(()=>{
        console.log("done with step B",avalue);
        resolve("Data from B") 
      },1000)
    })


  }
  dostepB()
  .then((avalue)=>{
    return dostepB(avalue) //returns a promise
  })
  .then((bvalue)=>{
    console.log("done with B:",bvalue);
  })

  .catch((err)=>{
    console.error("Error",err)
  })


//ASYNC/AWAIT
//Modern way to write async,js 
//-look sync,-Handles async,tasks without chaining .then()-works seamlessly with promises.

//async keyword(demo)
async function greet() {
  return "Hello zee!";
  
}
greet().then(msg=>console.log(msg))

//await keyword-{only works inside the async functions,pauses execution until promise is resolved}

function waittwoseconds(){
  return new Promise (resolve=>{
    setTimeout(()=> resolve("done waiting"),2000)
  })
}

async function run() {
  console.log("start");

  const result =await waittwoseconds();

  console.log(result);
  console.log("end");
  
}
run()


// async replacing the .then() chains with async/await

//instead of 
//fetch data()
//.then(res=> processData(res))
//.then(result =>console.log(result))
//.catch(err=>console.log(err))
//we can have

async function run(){
  try{
    const res =await fetchData();
    const result = await processData(res)
    console.log(result);
  }catch (err){
    console.log(err);
  }
}


//example for basic delay

function delay(ms){
  return new Promise((resolve)=>{
    setTimeout(resolve,ms);
  })
}

async function ran(){
  console.log("start");
  await delay(2000);
  console.log("2 seconds later");
}
ran()

//Error handling in async/await
async function run () {
  try{
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1")
    const data =await res.json() 
    console.log(data);
  } catch(err){
    console.log("caught an error:",err.message);
  }finally{
    console.log("this always runs");
  }
}


//sequential execution

function taskA(){
  return new Promise(resolve=>{
    setTimeout(()=>{
      resolve(" ✅Task  A completed")
    },1000)
  })
}

function taskB() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(" ✅Task B completed");
    }, 800);//wait for 0.8 seconds
  });
}

function taskC() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(" ✅Task C completed");
    }, 1200);//wait for 1.2seconds
  });
}

//for sequential

async function runsequential(){
  console.log("🔛loading sequential");

  const a = await taskA() //waits for A to finish

  const b = await taskB() //then wait for B to finish
  const c= await taskC() //then wait for C to finish


  console.log(a);
  console.log(b);
  console.log(c);
  console.log("🔃 sequential tasks completed");
}




async function runparallel() {
  console.log("loading  parallel .....");

  const [a, b, c] = await Promise.all([taskA(), taskB(), taskC()]);

  console.log(a);
  console.log(b);
  console.log(c);
  console.log("😂 parallel tasks completed");
}



//this particular function will help to throw error

async function checknumber(n){
  if(n>10){
    throw new Error("too big")
  }
  return n;
}

//main function

async function rin(){
  try{
    console.log("starting");
  const val  = await checknumber(15);

   console.log("succes! value is:",val);
  }catch (err) {

  console.log("caught:",err.message);
}
console.log("all done");
}









 



