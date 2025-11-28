var taskForm = document.querySelector(".task-form");
var taskInput = document.querySelector(".task-input");
var tasksContainer = document.querySelector(".task-list");

var nameInput = document.getElementById("name-input");
var emailInput = document.getElementById("email-input");

var profileName = document.getElementById("profile-name");
var profileEmail = document.getElementById("profile-email");
var profileTasks = document.getElementById("profile-tasks");


var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
var profile = JSON.parse(localStorage.getItem("profile") || "{}");


loadTasks();
loadProfile();


if (taskForm) {
    taskForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (taskInput.value.trim() === "") return;

        var newTask = {
            id: tasks.length + 1,
            text: taskInput.value,
            done: false
        };

        tasks.push(newTask);
        localStorage.setItem("tasks", JSON.stringify(tasks));

        addTaskToDOM(newTask);
        taskInput.value = "";
        updateProfileTasks();
    });
}

function addTaskToDOM(task) {
    tasksContainer.innerHTML += `
        <li class="task-item ${task.done ? "done" : "undone"}" data-id="${task.id}">
            <span class="task-id">${task.id}.</span>
            <span class="task-text">${task.text}</span>
        </li>
    `;

    addClickListenerToTask(task.id);
}


function loadTasks() {
    if (!tasksContainer) return;

    for (var i = 0; i < tasks.length; i++) {
        var t = tasks[i];

        tasksContainer.innerHTML += `
            <li class="task-item ${t.done ? "done" : "undone"}" data-id="${t.id}">
                <span class="task-id">${t.id}.</span>
                <span class="task-text">${t.text}</span>
            </li>
        `;
    }

    addEventListenersToExistingTasks();
}

function addEventListenersToExistingTasks() {
    var taskCards = document.getElementsByClassName("task-item");

    for (var i = 0; i < taskCards.length; i++) {
        var card = taskCards[i];

        card.addEventListener("click", function () {
            var id = this.dataset.id;
            toggleTask(id, this);
        });
    }
}

function addClickListenerToTask(id) {
    var card = document.querySelector(`.task-item[data-id="${id}"]`);

    if (card) {
        card.addEventListener("click", function () {
            toggleTask(id, card);
        });
    }
}


function toggleTask(id, elem) {
    var task = tasks.find(t => t.id == id);

    task.done = !task.done;

    elem.classList.toggle("done");
    elem.classList.toggle("undone");

    localStorage.setItem("tasks", JSON.stringify(tasks));

    updateProfileTasks();
}


function loadProfile() {
    if (!profileName) return;

    profileName.textContent = "Name: " + (profile.name || "No name");
    profileEmail.textContent = "Email: " + (profile.email || "No email");
    updateProfileTasks();
}

if (nameInput) {
    nameInput.addEventListener("input", function () {
        profile.name = nameInput.value;
        localStorage.setItem("profile", JSON.stringify(profile));
        profileName.textContent = "Name: " + profile.name;
    });
}

if (emailInput) {
    emailInput.addEventListener("input", function () {
        profile.email = emailInput.value;
        localStorage.setItem("profile", JSON.stringify(profile));
        profileEmail.textContent = "Email: " + profile.email;
    });
}

function updateProfileTasks() {
    if (!profileTasks) return;

    var completed = tasks.filter(t => t.done).length;
    profileTasks.textContent = "Completed Tasks: " + completed;
}
