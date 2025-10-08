//inbuit` modules :- fs[file system]`
//read file , write file, append , copy, delete

const fs = require("fs")

// i want to write the file

//sync 
//fs.writeFileSync("./jay.txt","my name is devendra");
//console.log("file write sucessfully")

//async
// fs.writeFile("./aman.txt","my name is aman",(err)=>{ })
// console.log("file write sucessfully")

//====================================================================

//UTF-8 -> unicode transformation format
//comuter store the text as binary number [0,1]
//UTF-8 defines how ton encode character (letter , symbol etc) into binary

//Read file 

// sync
// let result =fs.readFileSync("./aman.txt","utf-8");
// console.log(result);

// async
// fs.readFile("./aman.txt","utf-8",(err,result)=> {
//   if (err) {
//       console.log("error",err);
//   } else {
//       console.log(result);
//   }
// })

// append file :- by using this file we can add the content in the existing file.

// sync

// fs.appendFileSync("./aman.txt", "i am from indore \n");
// console.log("append file successfully");

// async

// fs.appendFile("./aman.txt", "my name is lakhan", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("content added successfully..");
//   }
// });

// ========================================

// copy fils :- by using this copy files.

// fs.copyFileSync("./aman.txt",'./tushar.txt')
// console.log("copy files  succ....");

// Async
// fs.copyFile("./tushar.txt","./goutam.txt",(err)=>{
//   if (err) {
//      console.log(err);
//   } else {
//      console.log("successfuly copied");
//   }
// })

// =====================================

// unlink - using the you can delete the file.

// fs.unlinkSync("./goutam.txt")
// console.log("files delelted");

// fs.unlink("./tushar.txt", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("successfuly deleted");
//   }
// });

// ===================================

// mkdir = by using this w can create the directory/folder.

// Async

// fs.mkdir("my-app/a/b", { recursive: true }, (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("successfully created the folder");
//   }
// });