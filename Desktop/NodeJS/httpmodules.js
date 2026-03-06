const http = require('http');

const server = http.createServer((req,res)=>{
    if(req.url === '/'){
    res.end("Welcome to our Home Page")
    }
    else if(req.url === '/about'){
        res.end("Here is our brief history")
    }
    else{
    res.end(`
        <h1>OOPS!<h1>
        <p>We can't seem to find the page you are looking for<p>
        `)
    }
})

server.listen(5000)