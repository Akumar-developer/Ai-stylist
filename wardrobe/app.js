const express = require("express") ;
const connectDB = require('./connectDB') ;
const dotenv = require('dotenv') ;
const morgan = require("morgan");

const app = express() ;
dotenv.config() ;
connectDB() ;

app.use(morgan('dev')) ;
app.use(express.json()) ;
app.use(express.urlencoded({extended: true})) ;

module.exports = app ;