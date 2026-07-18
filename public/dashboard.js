document.getElementById(
    "welcomeUser"
).innerText =
`Welcome Back, ${
localStorage.getItem("userName")
} 👋`;

async function loadTasks() {

    const response = await fetch(
`/tasks/${localStorage.getItem("userId")}`
);

    const tasks = await response.json();

    let output = "";

    let total = tasks.length;
    let pending = 0;
    let progress = 0;
    let completed = 0;

    tasks.forEach(task => {

        if(task.status === "Pending"){
            pending++;
        }

        if(task.status === "In Progress"){
            progress++;
        }

        if(task.status === "Completed"){
            completed++;
        }

        output += `
<tr>
    <td>${task.title}</td>
    <td>${task.description}</td>
    <td>${task.status}</td>
    <td>
    <button onclick="editTask(${task.id}, '${task.title}', '${task.description}', '${task.status}')">
        Edit
    </button>

    <button onclick="deleteTask(${task.id})">
        Delete
    </button>
</td>
</tr>
`;
    });

    document.getElementById("taskTable").innerHTML = output;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("pendingTasks").innerText = pending;
    document.getElementById("progressTasks").innerText = progress;
    document.getElementById("completedTasks").innerText = completed;
}

loadTasks();

async function addTask() {

    const title =
    document.getElementById("title").value;

    const description =
    document.getElementById("description").value;

    const status =
    document.getElementById("status").value;

    const response =
    await fetch("/addTask", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

       body: JSON.stringify({
    title,
    description,
    status,
    user_id: localStorage.getItem("userId"),
    priority,
    due_date
})

    });

    const result =
    await response.text();

    alert(result);

    location.reload();
}

async function deleteTask(id){

    const confirmDelete =
    confirm("Delete this task?");

    if(!confirmDelete) return;

    await fetch(`/tasks/${id}`,{
        method:"DELETE"
    });

    location.reload();
}

function editTask(id, title, description, status){

    document.getElementById("taskId").value = id;

    document.getElementById("title").value = title;

    document.getElementById("description").value = description;

    document.getElementById("status").value = status;

}

async function updateTask(){

    const id =
    document.getElementById("taskId").value;

    const title =
    document.getElementById("title").value;

    const description =
    document.getElementById("description").value;

    const status =
    document.getElementById("status").value;

    const priority =
document.getElementById("priority").value;

const due_date =
document.getElementById("due_date").value;

    const response =
    await fetch(`/tasks/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify({
    title,
    description,
    status,
    user_id: localStorage.getItem("userId"),
    priority,
    due_date
})
    });

    const result =
    await response.text();

    alert(result);

    location.reload();
}