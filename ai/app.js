const express = require("express") ;
const dotenv = require('dotenv') ;
const morgan = require("morgan");

const app = express() ;
dotenv.config() ;

app.use(morgan('dev')) ;
app.use(express.json()) ;
app.use(express.urlencoded({extended: true})) ;

module.exports = app ;