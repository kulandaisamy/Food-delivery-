import dotenv from "dotenv"
import express from "express"
import db from "./db.js"
import authRouter from "./routes/authRouter.js"
import adminRouter from "./routes/adminRouter.js"


dotenv.config()
const app=express()

app.use(express.json())

app.use("/api/auth",authRouter)
app.use("/api",adminRouter)

const initialise=async ()=>{
    try{
        app.listen(process.env.PORT,()=>{
    console.log("Server Start to run",process.env.PORT)
    
})
    }catch(e){
        console.log(e)
    }
}
initialise()


export default app