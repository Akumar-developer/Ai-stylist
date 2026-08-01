const dotenv = require("dotenv") ;

dotenv.config() ;

if(!process.env.JWT_SECRET_KEY) {
    throw new Error("Jwt secret key is not loaded") ;
}

if(!process.env.GOOGLE_CLIENT_ID) {
    throw new Error("GOOGLE_CLIENT_ID is not loaded") ;
}

if(!process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error("GOOGLE_CLIENT_SECRET is not loaded") ;
}

if(!process.env.GOOGLE_REFRESH_TOKEN) {
    throw new Error("GOOGLE_REFRESH_TOKEN is not loaded") ;
}

if(!process.env.GOOGLE_USER) {
    throw new Error("GOOGLE_USER is not loaded") ;
}


const config = {
    JWT_SECRET : process.env.JWT_SECRET_KEY,
    GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REFRESH_TOKEN:process.env.GOOGLE_REFRESH_TOKEN,
    GOOGLE_USER:process.env.GOOGLE_USER
}


module.exports = {config} ;