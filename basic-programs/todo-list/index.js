let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function() {
  let task = document.createElement("li");
  task.textContent = taskInput.value;

  let deleteBtn = document.createElement("Button");
  deleteBtn.textContent = "Delete";

  task.appendChild(deleteBtn);
  taskList.appendChild(task);

  deleteBtn.addEventListener("click", function() {
    task.remove();
  });


});