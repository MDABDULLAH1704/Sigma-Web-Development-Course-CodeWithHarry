import { a, b, c, d } from "./2myModule.js"
console.log(a, b, c, d);


import obj from "./2myModule.js"
console.log(obj);


import obj2 from "./3myModule.js"
console.log(obj2);


// const x = require("./3myModule.js");
// console.log(x);




// const http = require('node:http');

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = http.createServer((req, res) => {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/html');
//     res.end('<h1>Hello World</h1>');
// });

// server.listen(port, hostname, () => {
//     console.log(`Server running at http://${hostname}:${port}/`);
// });