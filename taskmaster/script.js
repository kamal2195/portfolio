const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

     const priorityColor =
    task.priority === "High" ? "red" :
    task.priority === "Medium" ? "orange" : "green";

li.innerHTML = `
    <span onclick="toggleTask(${index})">
        ${task.text} <br>
        <small style="color:${priorityColor}">
            ${task.priority} | ${task.dueDate || "No date"}
        </small>
    </span>
    <span class="delete-btn" onclick="deleteTask(${index})">✖</span>
`;

        list.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    // ✅ progress bar update
const completedTasks = tasks.filter(t => t.completed).length;
const progressPercent = (completedTasks / tasks.length) * 100 || 0;
document.getElementById("progress").style.width = progressPercent + "%";

// ✅ stats update
updateStats();

}
const completedTasks = tasks.filter(t => t.completed).length;
const progressPercent = (completedTasks / tasks.length) * 100 || 0;

document.getElementById("progress").style.width = progressPercent + "%";

function addTask() {
    
    const text = input.value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("due-date").value;

    if (text.trim() === "") return;

    tasks.push({
        text: text,
        completed: false,
        priority: priority,
        dueDate: dueDate
    });
    document.getElementById("due-date").value = "";

    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// Enter key support
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

renderTasks();
function updateStats() {
    const tasks = document.querySelectorAll("#task-list li");
    const completedTasks = document.querySelectorAll("#task-list li.completed");

    document.getElementById("total").innerText = tasks.length;
    document.getElementById("completed").innerText = completedTasks.length;
}