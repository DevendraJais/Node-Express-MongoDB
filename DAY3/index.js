const http = require("http");
const fs = require("fs");
const url = require("url")

const server = http.createServer((req,res)=>{
    const log = `\n${Date.now()} : ${req.method} : ${ req.url } new Request coming.....\n`
    const myUrl = url.parse(req.url, true)

    fs.appendFile("./log.txt",log,(err,data) => {
        switch(myUrl.pathname){
            case "/":
                if(req.method == "GET") res.end("HomePage, i am GET method")
                    break;
            case "/about":
                const userName = myUrl.query.myName;
                res.end(`hy , ${userName}`)
                break;
            case "/signup":
             if (req.method === "GET"){
                res.end("singup success");
             }
             else if (req.method === "POST"){
               res.end("signup sucess")
             }
             break;
             default:
                res.end("404 not found")
        }
    })
})

server.listen(7000,()=> console.log("server started....."))