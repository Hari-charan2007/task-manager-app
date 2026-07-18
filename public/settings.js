document.getElementById("userId").value =
localStorage.getItem("userId");

document.getElementById("userName").value =
localStorage.getItem("userName");

document.getElementById("userEmail").value =
localStorage.getItem("userEmail");

async function loadStats(){

    const response =
    await fetch(
    `/tasks/${localStorage.getItem("userId")}`
    );

    const tasks =
    await response.json();

    let total = tasks.length;
    let pending = 0;
    let progress = 0;
    let completed = 0;

    tasks.forEach(task=>{

        if(task.status==="Pending")
            pending++;

        if(task.status==="In Progress")
            progress++;

        if(task.status==="Completed")
            completed++;

    });

    document.getElementById("totalTasks")
    .innerText = total;

    document.getElementById("pendingTasks")
    .innerText = pending;

    document.getElementById("progressTasks")
    .innerText = progress;

    document.getElementById("completedTasks")
    .innerText = completed;
}

async function updateProfile(){

    const id =
    document.getElementById("userId").value;

    const name =
    document.getElementById("userName").value;

    const email =
    document.getElementById("userEmail").value;

    const response =
    await fetch(`/users/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email
        })

    });

    const result =
    await response.text();

    alert(result);

    localStorage.setItem(
        "userName",
        name
    );

    localStorage.setItem(
        "userEmail",
        email
    );
}

async function changePassword(){

    const id =
    localStorage.getItem("userId");

    const password =
    document.getElementById(
        "newPassword"
    ).value;

    const response =
    await fetch(
        `/users/password/${id}`,
        {

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            password
        })

    });

    const result =
    await response.text();

    alert(result);
}

function logout(){

    localStorage.clear();

    window.location.href="/";
}

loadStats();