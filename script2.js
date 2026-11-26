
// Get HTML Elements

const taskForm = document.getElementById("task-form");

const taskInput = document.getElementById("task-input");

const taskList = document.getElementById("task-list");

const taskCount = document.getElementById("task-count");

const completedCount = document.getElementById("completed-count");

const emptyMessage = document.getElementById("empty-message");

const clearBtn = document.getElementById("clear-btn");


// Load Tasks from LocalStorage

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];


// Save Tasks in LocalStorage

function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));

}


// Display Tasks on Screen

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Create Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "task-checkbox";

        checkbox.checked = task.completed;

        // Complete Task Event

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // Create Task Text

        const span = document.createElement("span");

        span.textContent = task.text;


        // Create Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";


        // Delete Task Event

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });

            saveTasks();

            displayTasks();

        });


        // Add Elements to List

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // Update Task Counter

    const completedTasks = tasks.filter(function(task) {

        return task.completed;

    }).length;

    taskCount.textContent = tasks.length + " tasks";

    completedCount.textContent = completedTasks + " completed";


    // Empty Message

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

}


// Add New Task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

});


// Clear All Tasks

clearBtn.addEventListener("click", function() {

    if (tasks.length === 0) {
        return;
    }

    const confirmed = confirm("Delete all tasks?");

    if (confirmed) {

        tasks = [];

        saveTasks();

        displayTasks();

    }

});


// Display Saved Tasks on Page Load

displayTasks();
