// Defining variables
const pendingList = document.querySelector(".pending-list");
const completedList = document.querySelector(".completed-list");
const newTask = document.querySelector("#new-task");
const newTaskForm = document.querySelector("#new-task-form");
const clearBtn = document.querySelector("#clear-btn");

try {

    // Event listener for new task form
    newTaskForm.addEventListener("submit", (event) => {
        let newTaskValue = newTask.value;
        newTaskValue = newTaskValue.trim();
        event.preventDefault();
        
        // Validating new task is not empty
        if (newTaskValue.length == 0) {
            newTask.value = "";
            throw new Error("Tasks must be at least 1 non-whitespace character.");
        } else {

            // Creating new task
            const newInputType = document.createElement("input");
            newInputType.type = "checkbox";
            newInputType.value = newTaskValue;

            const newLI = document.createElement("li");
            newLI.classList.add("li");

            const newTaskContent = document.createElement("span");
            newTaskContent.textContent = newTaskValue;

            // Creating edit button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.classList.add("editBtn");

            // Adding created elements to parent elements
            newLI.appendChild(newInputType);
            newLI.appendChild(newTaskContent);
            newLI.appendChild(editBtn);
            pendingList.appendChild(newLI);

        }

        // Resetting value of new task field
        newTask.value = "";
    });

    // Event listeners for moving tasks between lists
    pendingList.addEventListener("change", (event) => {
        completedList.appendChild(event.target.closest("li"));
    });
    completedList.addEventListener("change", (event) => {
        pendingList.appendChild(event.target.closest("li"));
    });

    // Event listener for clearing completed list
    clearBtn.addEventListener("click", (event) => {
        completedList.innerHTML = "";
    });

}
catch(e) {
    console.log(e);
}