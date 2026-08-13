const express = require("express") ;
const dotenv = require('dotenv') ;
const morgan = require("morgan");
const chat_routes = require("./routes/chat_routes")

const app = express() ;
dotenv.config() ;

app.use(morgan('dev')) ;
app.use(express.json()) ;
app.use(express.urlencoded({extended: true})) ;
app.use("/" , chat_routes) ;

module.exports = app ;