//types of selection

//getElementbyID
//getElementByClass
//getElementBytagName
//query selector
//querySelectorAll

//getelementbyidselector

const header = document.getElementById("header")
console.log(header);
console.log(header.textContent);

header.textContent="This is header"

// getElementbyclassname selctoritcollect element with the same class and but them in an array

const greetings =document.getElementsByClassName("greetings")

console.log(greetings);

greetings[0].style.color ="red"

// getElementsByTagName

const p=document.getElementsByTagName("p")
console.log(p);
const items =document.getElementsByTagName("li")

console.log(items);
console.log(items[1].textContent);
items[2].style.textDecoration ="line-through"

//queryselector selectors it only take the first selector  in an array
const  item=document.querySelector("li")

console.log(item);
const greetingz=document.querySelectorAll(".greetings")
console.log(greetingz);

const itemz=document.querySelectorAll("li")
console.log(items);
const headers =document.querySelectorAll("#header")
console.log(header);


//////
const box =document.getElementById("box")

box.innerHTML ="<h4> help"
console.log(box);

const image =document.querySelector("img")
image.src="cat.jpg"

// image.setAttribute("src","cat.jpg")

image.classList.add("animal")
console.log(image);

////HANDLING EVENTS
////element.addEventListner("event",function)


//clickevent

const title =document.getElementById("title")
const btn = document.getElementById("btn");

btn.addEventListener("click", function () {

     if (title.textContent === "cohort 7") {
          title.textContent ="cohort 8"
          
     } else {
          title.textContent ="cohort 7"
     }
})
//mouse event

const  text =document.getElementById("text")

text.addEventListener("mouseover",function(){
     text.style.color ="red"
})


//input element
const input =document.getElementById("name")
const output = document.getElementById("output")

input.addEventListener("input",function (){
     output.textContent =input.value
})

// submit event

const form =document.getElementById("form")
form.addEventListener("submit",function (event){
     event.preventDefault()
     alert("form submitted!")
})



     ///creating and removing elements
     const newparagraph =document.createElement("p")
     newparagraph.textContent="this is a new paragraph"

     document.body.appendChild(newparagraph)

     //removing element
     image.remove()


     // let button = document.getElementById("btn");

     // button.addEventListener("click", function () {
     //   alert("Button clicked");
     // });

//      const input = document.getElementsByid("name");
//      const output = document.getElementsByid("output");

//      input.addEventListener("input", function () {
//        output.textContent = input.value;
//      });

     
// const form = document.getElementsByid("form");
// form1.addEventListener("submit", function (event) {
//   event.preventDefault();
//   alert("grab me");
// });






