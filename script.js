// 1. صاوب مهمة فالصفحة
function createTask(text) {
  let li = document.createElement("li");
  li.textContent = text;
  li.onclick = function () {
    li.remove();
    saveTasks();
  };
  document.getElementById("taskList").appendChild(li);
}

// 2. الزر Add
function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") {
    alert("Write a task first");
  } else {
    createTask(input.value);
    saveTasks();
    input.value = "";
  }
}

// 3. سجل فالكناش
function saveTasks() {
  let items = document.querySelectorAll("li");
  let tasks = [];

  for (let i = 0; i < items.length; i++) {
    tasks.push(items[i].textContent);
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. ملي تتحل الصفحة، رجع المهام
let saved = JSON.parse(localStorage.getItem("tasks")) || [];

for (let i = 0; i < saved.length; i++) {
  createTask(saved[i]);
}