let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");

window.onload = function(){
    showTasks();
}

function addTask(){

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    let tasks = getTasks();

    tasks.push({
        text: taskInput.value,
        completed:false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    showTasks();
}

function getTasks(){
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function showTasks(){

    let tasks = getTasks();

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        
        <span class="task-text ${task.completed ? "completed" : ""}">
        ${task.text}
        </span>

        <div class="btns">

        <button class="complete-btn" onclick="completeTask(${index})">
        ✓
        </button>

        <button class="edit-btn" onclick="editTask(${index})">
        Edit
        </button>

        <button class="delete-btn" onclick="deleteTask(${index})">
        Delete
        </button>

        </div>
        
        `;

        taskList.appendChild(li);

    });

}

function completeTask(index){

    let tasks = getTasks();

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();

}

function deleteTask(index){

    let tasks = getTasks();

    tasks.splice(index,1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();

}

function editTask(index){

    let tasks = getTasks();

    let updatedTask = prompt("Edit your task", tasks[index].text);

    if(updatedTask !== null){

        tasks[index].text = updatedTask;

        localStorage.setItem("tasks", JSON.stringify(tasks));

        showTasks();

    }

}
