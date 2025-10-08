//expressjs install -> npm install express

const express = require("express");

const app = express();

app.get("/",(req,res)=>{
    return res.send("welcome to home page") 
});

app.get("/about",(req,res)=>{
    return res.send("welcome to abour page")
})

app.listen(8000, ()=> console.log("http://localhost:8000"))