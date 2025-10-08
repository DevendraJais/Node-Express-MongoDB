//mongo 
//require step -1

const express = require("express")
const mongoose = require("mongoose")
const fs = require("fs");

//app create of the express step-2
let app = express();

//connection mongoDb with application step-3
mongoose
 .connect("mongodb://127.0.0.1:27017/debugshala")
 .then(()=> console.log("MongoDB Connected..."))
 .catch((err)=> console.log("MongoDB not connected...",err))

 //we will create the schema -> hamare user ka shema kesa dhikta hai -> step -4

 const userSchema = new mongoose.Schema(
    {
        firstName :{
            type: String,
            require:true,
            unique:true,
        },
        jobTitle:{
            type: String,
        },
        gender:{
            type:String
        }
    },
    { timestamps : true}
 )

 //model creation step -5
 const User = mongoose.model("user",userSchema)

 //listen on port
 app.listen(7000,()=>{
    console.log("server started.....")
 })