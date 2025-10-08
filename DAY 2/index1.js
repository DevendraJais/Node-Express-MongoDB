const http = require("http")
const fs = require("fs")

const myserver = http.createServer((req,res) => {
    //http://localhost:7000/
    //http://localhost:7000/about
    //http://localhost:7000/contact


const log = `\n ${Date.now()} : ${req.url} new request coming...\n`;
fs.appendFile("./log.txt",log,(err,data)=>{
    switch (req.url){
        case "/":
        res.end("i am homepage")
        break;

        case "/about":
        res.end("wlcome to about page")
        break;

        case "/contact":
        res.end("welcome to contact page")
        break;

        default :
        res.end("404 page not found")
    }
})
})

myserver.listen(7000,()=>console.log("sever started....."))