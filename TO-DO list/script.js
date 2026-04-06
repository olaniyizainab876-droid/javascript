const input= document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn");
const list= document.getElementById("taskList")

addBtn.addEventListener("click", addTask)

function addTask () {
     const taskText = input.value.trim();
     if(taskText === "") return;

     const li= document.createElement("li")

const span = document.createElement("span")
span.textContent= taskText;
span.classList.add("task-text")

span.addEventListener("click",() => {
     span.classList.toggle("completed")
})

const actions = document.createElement("div")
actions.classList.add("actions")


const editBtn = document.createElement("button")
editBtn.textContent="Edit"
editBtn.classList.add("edit")

editBtn.addEventListener("click",() => {
     const newText = prompt("update your text:",span.textContent)
     if(newText !== null && newText.trim() !== ""){
          span.textContent = newText;
     }
})

const deleteBtn = document.createElement("button");
deleteBtn.textContent="Delete"
deleteBtn.classList.add("delete")

deleteBtn.addEventListener("click",()=> {
     li.remove();
})
actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

li.appendChild(span);
li.appendChild(actions)

list.appendChild(li)

input.value = "";


}