//fs - file system
//http - create server
//jab bhi changes kro, every time node index.js terminal

const http = require('http')

const server = http.createServer((req,res)=>{
   console.log("new request coming....")
   console.log(req.headers);
   console.log(req)
   res.end("hello i am learning nodejs")
})

server.listen(7000, ()=> console.log("server started...."))