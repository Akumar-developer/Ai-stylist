const http = require("http") ;
const app = require('./app') ;
const dotenv = require("dotenv") ;

dotenv.config() ;
const server = http.createServer(app) ;


port = 3001 || process.env.PORT ;

server.listen(port , ()=>{
    console.log(`User-Auth server is running on ${port} `)
});