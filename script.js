const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const themeToggle = document.getElementById("themeToggle");
const filterBtns = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ========== RENDER TASKS ==========
function renderTasks() {
  taskList.innerHTML = "";
  let filtered = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button class="edit">✏️</button>
        <button class="delete">🗑️</button>
      </div>
    `;

    li.querySelector("span").addEventListener("click", () => toggleComplete(index));
    li.querySelector(".edit").addEventListener("click", () => editTask(index));
    li.querySelector(".delete").addEventListener("click", () => deleteTask(index));

    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ========== ADD TASK ==========
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return alert("Task cannot be empty!");
  tasks.push({ text, completed: false });
  taskInput.value = "";
  renderTasks();
}

// ========== TOGGLE COMPLETE ==========
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// ========== EDIT TASK ==========
function editTask(index) {
  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}

// ========== DELETE TASK ==========
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// ========== CLEAR ALL ==========
function clearTasks() {
  if (confirm("Are you sure you want to clear all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

// ========== THEME TOGGLE ==========
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ========== FILTER HANDLER ==========
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// ========== EVENTS ==========
addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearTasks);
taskInput.addEventListener("keypress", (e) => e.key === "Enter" && addTask());

// Initial Render
renderTasks();
