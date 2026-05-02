const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

function addTask() {
    const taskText = input.value;
    if (taskText === "") return;
    
    const li = document.createElement("li");
    li.textContent = taskText;
    li.addEventListener("click", function () {
        li.classList.toggle("mark");
    });
    
    const del = document.createElement("button")
    del.textContent = "Delete";
    del.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove()
    });
    li.appendChild(del);
    list.appendChild(li);
    input.value = "";
}

button.addEventListener("click", addTask);
input.addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        addTask();
    }
});