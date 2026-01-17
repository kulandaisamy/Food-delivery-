import pkg from "pg"
import dotenv from "dotenv"


const {Pool} = pkg
dotenv.config()

const db=new Pool({
    host:process.env.DB_HOST,
    port:parseInt(process.env.DB_PORT),
    user:process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_NAME
})

console.log("DB_USER:", process.env.DB_USER, "DB_PASS:", process.env.DB_PASS);

export default db