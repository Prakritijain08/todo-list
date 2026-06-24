let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = currentFilter) {

    currentFilter = filter;
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (filter === "active") {
            return !task.completed;
        }

        if (filter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="task-text ${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <div class="actions">
                <button class="complete-btn" onclick="toggleTask(${index})">
                    <i class="fas fa-check"></i>
                </button>

                <button class="edit-btn" onclick="editTask(${index})">
                    <i class="fas fa-pen"></i>
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

document.getElementById("addBtn").addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

function toggleTask(index){
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index){

    let newTask = prompt("Edit Task", tasks[index].text);

    if(newTask){
        tasks[index].text = newTask;
        saveTasks();
        renderTasks();
    }
}

function filterTasks(filter){
    renderTasks(filter);
}

renderTasks();