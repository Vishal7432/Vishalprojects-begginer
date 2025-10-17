const inpuntBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');


//Creating p tag
const addTodo = () => {
    const inputText = inputBox.value.trim();
    if(inputText.length <= 0){
        alert("You must write something in your to do");
        return false;
    }
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerHTML = inputText;
    li.appendChild(p);

    //Creating Edit Btn
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("Btn", "editBtn")
    li.appendChild(editBtn);

     //Creating Delete Btn
     const deleteBtn = document.createElement("button");
     deleteBtn.innerText = "Remove";
     deleteBtn.classList.add("Btn", "deleteBtn");
     li.appendChild(deleteBtn);
 

    todoList.appendChild(li);
    inpuntBox.value = "";
    
}

const updateTodo = (e) =>{
   // console.log(e.target);
   if(e.target.innerHTML === "Remove"){
    todoList.removeChild(e.target.parentElement);
    
   }

}
addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', updateTodo);
