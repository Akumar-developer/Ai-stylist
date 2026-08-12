const path = require("path") ;
const express = require("express") ;
const connectDB = require('./DB/connectDB') ;
const dotenv = require('dotenv') ;
const morgan = require("morgan");
const cookie_parser = require("cookie-parser") ;
const auth_routes = require('./routes/auth_routes') ;

const app = express() ;
dotenv.config() ;
connectDB() ;

app.use(morgan('dev')) ;
app.use(express.json()) ;
app.use(express.urlencoded({extended: true})) ;
app.use(cookie_parser()) ;


app.use('/auth' , auth_routes) ;



module.exports = app ;