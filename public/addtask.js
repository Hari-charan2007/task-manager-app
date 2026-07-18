async function addTask(){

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

    if(!title || !description){
        alert("Please fill all fields");
        return;
    }

    const response =
    await fetch("/addTask",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

       body:JSON.stringify({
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