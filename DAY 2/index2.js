// url understanding

// youtube :- codeWithHarry
// queryParaString :-

// https://www.youtube.com/results?app=desktop&sp=mAEA&search_query=code+with+herry
// we will define the query parastring ?

// http , fs , url[externally module]

const http = require("http"); // create server
const fs = require("fs"); // file related methods
const url = require("url"); // url -> url convert into String

const myServer = http.createServer((req, res) => {
  const log1 = `${Date.now()} : ${req.url} new request is coming..`;
  const myUrl = url.parse(req.url, true);
  //  url method accept two argument [req.url] and true /false

  fs.appendFile("./log1.txt", log1, (err, data) => {
    switch (myUrl.pathname) {
      case "/":
        res.end("homepage");
        break;
      case "/about":
        const userName = myUrl.query.myName;
        const age = myUrl.query.age;
        res.end(`hy ,${userName} your age is ${age}`);
        break;
      case "/contact-us":
        res.end("welcome to contact page");
        break;
      default:
        res.end("404 not found");
    }
  });
});
myServer.listen(9000, () => {
  console.log(`http://localhost:9000`);
});