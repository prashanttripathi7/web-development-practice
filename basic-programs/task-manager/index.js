let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function() {
  let task = document.createElement("li");
  task.textContent = taskInput.value;

  task.addEventListener("click", function() {
    task.classList.toggle("completed");

  });

  taskList.appendChild(task);
  taskInput.value="";


});
