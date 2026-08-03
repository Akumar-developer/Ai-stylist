const dotenv = require("dotenv") ;

dotenv.config() ;

if(!process.env.JWT_SECRET_KEY) {
    throw new Error("Jwt secret key is not loaded") ;
}

const config = {
    JWT_SECRET : process.env.JWT_SECRET_KEY
}

module.exports = {config} ;