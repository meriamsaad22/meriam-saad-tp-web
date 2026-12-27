
// Récupération des éléments HTML

const taskForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter");

// Récupération des tâches sauvegardées

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// Sauvegarder les tâches dans localStorage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Afficher les tâches

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });


    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        // Checkbox pour terminer une tâche

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Terminer la tâche");


        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // Texte de la tâche

        const span = document.createElement("span");

        span.textContent = task.text;


        // Bouton supprimer

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-btn";


        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(t) {
                return t.id !== task.id;
            });

            saveTasks();

            displayTasks();

        });


        // Ajouter les éléments à la liste

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


    // Calculer les tâches restantes

    const remainingTasks = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    taskCount.textContent =
        "Tâches restantes : " + remainingTasks;

}


// Ajouter une nouvelle tâche

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Veuillez saisir une tâche !");

        return;

    }


    const newTask = {

        id: Date.now(),
        text: taskText,
        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();

});


// Gestion des filtres

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();

    });

});


// Afficher les tâches au démarrage

displayTasks();
