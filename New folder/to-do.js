// Get references to HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

// Add event listener to the "Add Task" button
addTaskButton.addEventListener("click", addTask);

// Function to add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create a new list item (task)
  const li = document.createElement("li");

  // Create a text node with the task text
  const textNode = document.createTextNode(taskText);
  // Append the text node to the list item
  li.appendChild(textNode);

  // Create a button to remove the task
  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.classList.add("remove-btn");

  // Add an event listener to remove the task when clicked
  removeButton.addEventListener("click", function () {
    li.remove();
  });

  // Add event listener to toggle task completion
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Append the remove button to the list item
  li.appendChild(removeButton);
  // Append the new list item to the task list
  taskList.appendChild(li);

  // Clear the input field
  taskInput.value = "";
}
