const http = require('http');
const app  = http.createServer((req, res) =>{
  res.writeHead(200, { 'Content-Type': 'text/plain'});
  res.end('Hello World!\n')
});

const PORT = process.env.PORT || 8080 
app.listen(PORT, () =>{
  console.log(`server listening on port ${PORT}`)
  
})
