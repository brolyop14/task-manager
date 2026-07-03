let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");

const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");
const pendingTask = document.getElementById("pendingTask");

const filters = document.querySelectorAll(".filter");

const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");
const updateBtn = document.getElementById("updateBtn");
const cancelBtn = document.getElementById("cancelBtn");

let currentFilter = "all";
let editIndex = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {

    totalTask.textContent = tasks.length;

    completedTask.textContent =
        tasks.filter(task => task.completed).length;

    pendingTask.textContent =
        tasks.filter(task => !task.completed).length;
}

function renderTasks() {

    taskList.innerHTML = "";

    let keyword = search.value.toLowerCase();

    let filteredTasks = tasks.filter(task => {

        let matchSearch =
            task.name.toLowerCase().includes(keyword);

        let matchFilter = true;

        if (currentFilter === "completed") {
            matchFilter = task.completed;
        }

        if (currentFilter === "pending") {
            matchFilter = !task.completed;
        }

        return matchSearch && matchFilter;
    });

    filteredTasks.forEach(task => {

        const index = tasks.indexOf(task);

        const li = document.createElement("li");

        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <div class="left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${index})">

                <span>${task.name}</span>

            </div>

            <div class="actions">

                <button
                    class="edit"
                    onclick="openEdit(${index})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="delete"
                    onclick="deleteTask(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateCounter();
    saveTasks();
}

addBtn.addEventListener("click", () => {

    let value = taskInput.value.trim();

    if (value === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        name: value,
        completed: false
    });

    taskInput.value = "";

    renderTasks();
});

renderTasks();

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    renderTasks();
}


// Delete Task

function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        renderTasks();
    }

}


// Open Edit Modal

function openEdit(index) {

    editIndex = index;

    editInput.value = tasks[index].name;

    editModal.style.display = "flex";

}


// Update Task

updateBtn.addEventListener("click", () => {

    let value = editInput.value.trim();

    if (value === "") {

        alert("Task cannot be empty");

        return;
    }

    tasks[editIndex].name = value;

    editModal.style.display = "none";

    renderTasks();

});


// Cancel Modal

cancelBtn.addEventListener("click", () => {

    editModal.style.display = "none";

});


// Close Modal on Outside Click

window.addEventListener("click", (e) => {

    if (e.target === editModal) {

        editModal.style.display = "none";

    }

});


// Search

search.addEventListener("keyup", () => {

    renderTasks();

});


// Filter

filters.forEach(btn => {

    btn.addEventListener("click", () => {

        filters.forEach(button => {

            button.classList.remove("active");

        });

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});


// Enter Key Support

taskInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        addBtn.click();

    }

});


// Initial Render

renderTasks()