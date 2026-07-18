let allTasks = [];

async function loadTasks(){

    const response =
    await fetch(
`/tasks/${localStorage.getItem("userId")}`
);

    const tasks =
    await response.json();

    allTasks = tasks;

    displayTasks(tasks);
}

function displayTasks(tasks){

    let output = "";

    tasks.forEach(task => {

        output += `
        <tr>
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td>${task.status}</td>

            <td>
                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("taskTable").innerHTML = output;
}

function searchTasks(){

    const search =
    document.getElementById("searchTask")
    .value
    .toLowerCase();

    const filtered =
    allTasks.filter(task =>
        task.title.toLowerCase().includes(search)
    );

    displayTasks(filtered);
}

async function deleteTask(id){

    if(!confirm("Delete Task?")) return;

    await fetch(`/tasks/${id}`,{
        method:"DELETE"
    });

    loadTasks();
}

loadTasks();