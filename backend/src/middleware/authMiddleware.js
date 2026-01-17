import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

export const authMiddleware=async (request,response,next)=>{
    const authHeader=request.headers["authorization"]
    const token=authHeader.split(" ")[1]
    if(!token){
        return response.status(401).send({message:"No Token Found"})
    }
    const payload=jwt.verify(token,process.env.JWT_SECRET)
    request.user={
        userId:payload.userId,
        email:payload.email,
        role:payload.role
    }
    next();
}