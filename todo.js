const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem()
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    list.innerHTML = "";
    tasks.forEach(function(task, index) {
        const li = document.createElement("li");
        li.textContent = task.text;

        if (task.mark) {
            li.classList.add("mark");
        }
        
        li.addEventListener("click", function () {
            tasks[index].mark = !tasks[index].mark;
            saveTasks();
            renderTasks();
        });

        const del = document.createElement("button")
        del.textContent = "Delete";
        del.addEventListener("click", function (e) {
            e.stopPropagation();

            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });
        li.appendChild(del);
        list.appendChild(li);
    });
}

function addTask() {
    const taskText = input.value;
    if (taskText === "") return;
    
    tasks.push({
        text: taskText,
        mark: false
    });
    saveTasks();
    renderTasks();

    input.value = "";
}

button.addEventListener("click", addTask);

input.addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        addTask();
    }
});

renderTasks();