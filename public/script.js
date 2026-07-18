async function registerUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(!name || !email || !password){
        alert("Fill all fields");
        return;
    }

    const response = await fetch("/register",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name,
            email,
            password
        })
    });

    const result = await response.text();

    alert(result);
}

async function loginUser() {

    const email =
    document.getElementById("loginEmail").value;

    const password =
    document.getElementById("loginPassword").value;

    if(!email || !password){
        alert("Fill all fields");
        return;
    }

    const response = await fetch("/login",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            email,
            password
        })
    });

    const result = await response.json();

    if(result.success){

        localStorage.setItem(
            "userName",
            result.name
        );

        localStorage.setItem(
            "userEmail",
            result.email
        );

        localStorage.setItem(
    "userId",
    result.id
);
        alert("Login Successful");

        window.location.href =
        "dashboard.html";

    }
    else{

        alert("Invalid Email or Password");

    }
}
