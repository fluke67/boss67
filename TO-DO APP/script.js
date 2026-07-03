function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("กรุณากรอกงาน");
        return;
    }

    let li = createTask(task, false);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
    saveTasks();
}

function createTask(text, completed) {

    let li = document.createElement("li");

    let now = new Date();
    let date = now.toLocaleString("th-TH");

    li.innerHTML = `
        <div>
            <span class="${completed ? "completed" : ""}" onclick="toggleTask(this)">
                ${text}
            </span>
            <br>
            <small>${date}</small>
        </div>

        <button class="delete-btn" onclick="deleteTask(this)">ลบ</button>
    `;

    return li;
}

function deleteTask(button) {
    button.parentElement.remove();
    saveTasks();
}

function toggleTask(task) {
    task.classList.toggle("completed");
    saveTasks();
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.querySelector("span").classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

window.onload = function () {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        let li = createTask(task.text, task.completed);
        document.getElementById("taskList").appendChild(li);
    });
};