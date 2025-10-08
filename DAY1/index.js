//first import the module
// const math = require("./Math")
//console.log("my function is math", math.add(20,10));
//console.log("my function is math", math.sub(20,10));

const {add,sub} = require("./Math1");
console.log("my function is math", add(30,10))
console.log("my function is math", sub(30,10))