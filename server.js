const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "Siva@123",
    database: "taskmanager"
});

db.connect(err => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected!");
    }
});

app.post("/register",(req,res)=>{

    const {name,email,password} = req.body;

    const sql =
    "INSERT INTO users(name,email,password) VALUES(?,?,?)";

    db.query(
        sql,
        [name,email,password],
        (err,result)=>{

            if(err){
                console.log(err);
                res.send("Registration Failed");
            }
            else{
                res.send("Registration Successful");
            }
        }
    );
});

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql =
    "SELECT * FROM users WHERE email=? AND password=?";

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {
                console.log(err);
                res.send("Login Failed");
            }
            else {

               if (result.length > 0) {

    res.json({
    success:true,
    id: result[0].id,
    name: result[0].name,
    email: result[0].email
});

}
                else {
                    res.json({
    success:false
});
                }

            }
        }
    );

});

app.get("/tasks", (req, res) => {

    db.query(
        "SELECT * FROM tasks",
        (err, result) => {

            if(err){
                res.send(err);
            }
            else{
                res.json(result);
            }
        }
    );

});

app.post("/addTask",(req,res)=>{

    const {
        title,
        description,
        status,
        user_id,
        priority,
        due_date
    } = req.body;

    const sql =
    `INSERT INTO tasks
    (title,description,status,user_id,priority,due_date)
    VALUES (?,?,?,?,?,?)`;

    db.query(
        sql,
       [
    title,
    description,
    status,
    user_id,
    priority,
    due_date
],
        (err,result)=>{

            if(err){
                console.log(err);
                res.send("Task Not Added");
            }
            else{
                res.send("Task Added Successfully");
            }
        }
    );
});

app.get("/tasks/:userId",(req,res)=>{

    const userId = req.params.userId;

    db.query(
        "SELECT * FROM tasks WHERE user_id=?",
        [userId],
        (err,result)=>{

            if(err){
                console.log(err);
                res.send(err);
            }
            else{
                res.json(result);
            }
        }
    );

});

app.delete("/tasks/:id",(req,res)=>{

    const taskId = req.params.id;

    db.query(
        "DELETE FROM tasks WHERE id=?",
        [taskId],
        (err,result)=>{

            if(err){
                res.send("Delete Failed");
            }
            else{
                res.send("Task Deleted");
            }
        }
    );
});

app.put("/tasks/:id",(req,res)=>{

    const taskId = req.params.id;

    const {
title,
description,
status,
user_id
} = req.body;

    db.query(
        `UPDATE tasks
         SET title=?,
             description=?,
             status=?
         WHERE id=?`,
        [
            title,
            description,
            status,
            taskId
        ],
        (err,result)=>{

            if(err){
                console.log(err);
                res.send("Update Failed");
            }
            else{
                res.send("Task Updated");
            }
        }
    );

});

app.get("/", (req,res)=>{

    res.sendFile(
        __dirname + "/public/login.html"
    );

});

app.put("/users/:id",(req,res)=>{

    const id =
    req.params.id;

    const {
        name,
        email
    } = req.body;

    db.query(

        "UPDATE users SET name=?, email=? WHERE id=?",

        [name,email,id],

        (err,result)=>{

            if(err){

                console.log(err);

                res.send(
                    "Profile Update Failed"
                );

            }else{

                res.send(
                    "Profile Updated Successfully"
                );

            }

        }

    );

});

app.put("/users/password/:id",(req,res)=>{

    const id =
    req.params.id;

    const {
        password
    } = req.body;

    db.query(

        "UPDATE users SET password=? WHERE id=?",

        [password,id],

        (err,result)=>{

            if(err){

                console.log(err);

                res.send(
                    "Password Change Failed"
                );

            }else{

                res.send(
                    "Password Updated Successfully"
                );

            }

        }

    );

});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});