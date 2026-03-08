const http = require('http');

const port = 3000;

http.createServer((req, res) => {
  res.write("DevOps Lifecycle Project Running Successfully!");
  res.end();
}).listen(port);

console.log("Server running on port 3000");