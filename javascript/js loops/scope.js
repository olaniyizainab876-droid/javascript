//scope:scope is a area of a program where a variable can be accesssed.functions have their own own scope,which means that variables defined inside a function cannot be accessed outside of it  

//types of scope
//global scope
//block scope
//local or function scope


//GLOBAL SCOPE:it is a variable declared outside of any function are global sope and can be accessed from anywhere in the code
     //example decled inside
          let message ="hello cohort"
          function showmessage(){
               console.log(message);
          }
//global scope decled outside
          showmessage()
          console.log(message);


     let sitename ="my website"
          function displayheader(){
               console.log("welcome to " + sitename);
          }

          function displayfooter(){
               console.log("thank you for visiting " + sitename);
          }

          displayheader();
          displayfooter();
          // nesting function inside function
          let language ="javascript"

          function outer(){
               function inner(){
                    console.log("learning " + language);
               }
               inner()
          }
          outer()

          //local scope can be decled inside a function and can only be accessed within that function

          //example 1
          function mynumber(){
               let number =10;
               console.log(number);
          }
          mynumber()
          
         function addnumbers(){
               let a=5;
               let b =10;
               let sum =a+b;

               console.log(sum);
         }
         addnumbers()

         //example 3
         function multiply(x,y){
          let result =x*y;
          console.log(result);
         }
         multiply(4,6)


         //block scope:block scope refers to variables that are declared inside a block{} and can only be accessed within that block.

         //A block is any code written curly braces{} such as:if statement,for loops,while loops,and plain {}blocks


         if (true){
          let age = 40;
          console.log(age);
         }

         const country ="nigeria"
         console.log(country);

         for(let i=0;i<3; i++){
          console.log(i);
         }



         function checkevennumbers(numbers){
          let evennumbers =[]
          for(let i=0; i< numbers.length; i++){
               if(numbers[i] %2 === 0){
                    evennumbers.push(numbers[i])
               }
          }
          return evennumbers
         }

         const m=checkevennumbers([1,2,3,4,5,6,7,8,9])
         console.log("even numbers: ", m);


