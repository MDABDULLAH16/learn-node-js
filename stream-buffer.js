const http = require('http');
 const fs = require('fs');
const { buffer } = require('stream/consumers');
const server = http.createServer();

server.on('request', (req, res) => {
    console.log(req.method, req.url);
    if (req.url==='/read-file' && req.method==='GET') {
        const readStream = fs.createReadStream(process.cwd() + '/text2.txt');
        
        readStream.on('data', (buffer) => {
            res.write(buffer)
        })

        readStream.on('end', () => {
            
            res.end('hello world');
        })
    }
});

server.listen(5000, () => {
    console.log('server is running port on 5000');
})