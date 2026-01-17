import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import {loginadminQuery,loginManagerQuery,customerLoginQuery} from "../models/login.js"
import {registerQuery,validatingUser,registerAddress} from "../models/RegisterUser.js"
import dotenv from "dotenv"

dotenv.config()



//create jwt token 
const jwtTokenGenerator=async (payload)=>{
    return jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"8h"})
}

//login admin
export const loginadmin=async (request,response)=>{
    const {email,password,role}=request.body
    const loginAdminResult=await loginadminQuery(role,email)
    if (loginAdminResult.rows.length === 0) {
    return response.status(400).send({ message: "Invalid email or role" });
}
    const user=loginAdminResult.rows[0]
    if (!user.password) {
    return response.status(500).send({ message: "Password not found in DB" });
}
    const adminId= user.user_id
    const hashed_password=user.password
    const isPassword=await bcrypt.compare(password,hashed_password)
   if (!isPassword) {
    return response.status(400).send({ message: "Incorrect password" });
}
    if(isPassword){
        const payload={
            userId:adminId,email,role
        }
        const jwtToken=await jwtTokenGenerator(payload)
        response.send({message:jwtToken})
    }
}

//register manmager
export const registerManager=async (request,response)=>{
    const {managerName,email,password,phone,role,address_line1,address_line2,city,state,pincode,country}=request.body
    const validateManagerResult=await validatingUser(email,role)
    if(validateManagerResult.rows.length>0){
        return response.status(400).send({message:"Manager Already Exist"})
    }
    const registerManagerResult=await registerQuery(managerName,email,password,phone,role)
    const managerId=registerManagerResult.rows[0].user_id
    const registerUserAddress=await registerAddress(managerId,address_line1,address_line2,city,state,pincode,country)
    const addressId=registerUserAddress.rows[0].address_id
    if(registerManagerResult.rows.length===0){
        return response.status(400).send({message:"No Data Registered something went wrong"})
    }
    
    const payload={
        userId:managerId,
        addressId,
        email,
        role
        
    }
    const jwtToken=await jwtTokenGenerator(payload)
    response.status(200).send({message:jwtToken})
}

//api manager login
export const loginManager=async (request,response)=>{
    const {email,password,role}=request.body
    const loqinManagerResult=await loginManagerQuery(email,role)
    if(loqinManagerResult.rows.length===0){
        return response.status(400).send({message:"User does not exist. Please register first"})
    }
    const managerId=loqinManagerResult.rows[0].user_id
    const hashed_password=loqinManagerResult.rows[0].password
    const isPassword=await bcrypt.compare(password,hashed_password)
    if(!isPassword){
        return response.status(400).send({message:"Password Invalid"})
    }
    const payload={
        userId:managerId,
        email,role
    }
    const jwtToken=await jwtTokenGenerator(payload)
    response.status(200).send({message:jwtToken})
}

//api customer register
export const registerCustomer=async (request,response)=>{
    const {userName,email,password,phone,role,address_line1,address_line2,city,state,pincode,country}=request.body
    const validatingResult=await validatingUser(email,role)
    if(validatingResult.rows.length>0){
        return response.status(400).send({message:"User Already Exist"})
    }
    const registerCustomerResult=await registerQuery(userName,email,password,phone,role)
    const customerId=registerCustomerResult.rows[0].user_id
    const registerUserAddress=await registerAddress(managerId,address_line1,address_line2,city,state,pincode,country)
    const addressId=registerUserAddress.rows[0].address_id
    if(registerCustomerResult.rows.length===0){
        return response.status(400).send({message:"No Data Registered something went wrong"})
    }
    
    const payload={
        userId:customerId,
        addressId,email,role
    }
    const jwtToken=await jwtTokenGenerator(payload)
    response.status(200).send({message:jwtToken})
}

//api customer login
export const customerLogin=async (request,response)=>{
    const {email,password,role}=request.body
 
    const customerLoginResult=await customerLoginQuery(email,role)
    if(customerLoginResult.rows.length===0){
        return response.status(400).send({message:"User does not exist. Please register first"})
    }
    const hashed_password=customerLoginResult.rows[0].password
    const isPassword=await bcrypt.compare(password,hashed_password)
    if(!isPassword){
        return response.status(400).send({message:"PassWord Invalid"})
    }
    const customerId=customerLoginResult.rows[0].user_id
    const payload={
        userId:customerId,email,role
    }
    const jwtToken=await jwtTokenGenerator(payload)
    response.status(200).send({message:jwtToken})
}

