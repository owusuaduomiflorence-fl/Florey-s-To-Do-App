// Selectors
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");
const remainingSpan = document.getElementById("remaining-count");
const emptyState = document.getElementById("empty-state");
const filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

function updateUI() {
  const allTasks = document.querySelectorAll(".task-item:not(.removing)");
  const activeTasks = document.querySelectorAll(
    ".task-item:not(.removing):not(.completed)",
  );

  const activeCount = activeTasks.length;
  remainingSpan.textContent = `${activeCount} star${activeCount !== 1 ? "s" : ""} in your constellation`;
  remainingSpan.classList.remove("bounce");
  void remainingSpan.offsetWidth;
  remainingSpan.classList.add("bounce");

  if (allTasks.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  applyFilter(currentFilter);
}

function applyFilter(filter) {
  currentFilter = filter;
  const items = document.querySelectorAll(".task-item:not(.removing)");
  items.forEach((item) => {
    const isCompleted = item.classList.contains("completed");
    switch (filter) {
      case "all":
        item.classList.remove("hidden");
        break;
      case "active":
        item.classList.toggle("hidden", isCompleted);
        break;
      case "completed":
        item.classList.toggle("hidden", !isCompleted);
        break;
    }
  });

  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.style.border = "2px solid #ef4444";
    setTimeout(() => (taskInput.style.border = ""), 600);
    return;
  }

  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const del = document.createElement("button");
  del.className = "delete-btn";
  del.innerHTML = "✕";
  del.setAttribute("aria-label", "Delete task");

  li.appendChild(span);
  li.appendChild(del);
  taskList.appendChild(li);

  taskInput.value = "";
  taskInput.focus();
  updateUI();
}

function deleteTask(taskElement) {
  if (taskElement.classList.contains("removing")) return;
  taskElement.classList.add("removing");
  taskElement.addEventListener("animationend", function onRemove() {
    taskElement.remove();
    updateUI();
    taskElement.removeEventListener("animationend", onRemove);
  });
}

function clearAllTasks() {
  const items = document.querySelectorAll(".task-item:not(.removing)");
  if (items.length === 0) return;

  clearBtn.style.animation = "pulse 0.4s ease";
  setTimeout(() => (clearBtn.style.animation = ""), 400);

  items.forEach((item) => {
    item.classList.add("removing");
  });

  setTimeout(() => {
    taskList.innerHTML = "";
    updateUI();
  }, 500);
}

taskList.addEventListener("click", (e) => {
  const taskItem = e.target.closest(".task-item");
  if (!taskItem) return;

  if (e.target.closest(".delete-btn")) {
    deleteTask(taskItem);
    return;
  }

  taskItem.classList.toggle("completed");
  updateUI();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyFilter(btn.dataset.filter);
  });
});

clearBtn.addEventListener("click", clearAllTasks);
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addTask();
  }
});

updateUI();
