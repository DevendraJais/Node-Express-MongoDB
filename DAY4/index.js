const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

let app = express();
let PORT = 8000;

// middleware // it is use to parse data that come from an html form(convert data into object form)
// built in middleware (form data handle)   //we can also create own middleware
app.use(express.urlencoded({ extended: false }));

// get the data using the data
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// Get user by ID
app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ status: "error", message: "User not found" });
  }

  return res.json(user);
});

// post the data / create the data
// app.post("/api/users",(req,res)=>{
//    const body = req.body;
//    users.push({...body , id:users.length+1});
//    fs.writeFile(`${__dirname}/MOCK_DATA.json`,JSON.stringify(users),(err,data)=>{
//     return res.json({ status:"success", id:users.length, data})
//    }
//   );
// })

app.route("api/users/:id").get(()=>{
    const id = Number(req.params.id);
    const user = users.find((user)=> user.id === id);
    return res.json(user);
})

.patch((req,res)=>{
    return res.json({ status :"update pending   "})
})

.delete((req,res)=>{
    return res.json({ status :"delete pendind"})
})
//Post save the data(new data)
app.post("/api/users",(req,res)=>{
   const body = req.body;
   let newUser = ({...body , id:users.length+1});
   users.push(newUser)
   fs.writeFile(`${__dirname}/MOCK_DATA.json`,JSON.stringify(users),(err,data)=>{
    return res.json({ status:"success", id:users.length, data:newUser})
   }
  );
})


app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});