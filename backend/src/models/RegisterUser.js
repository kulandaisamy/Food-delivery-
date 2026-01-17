import db from "../db.js"
import bcrypt from "bcrypt"

export const registerQuery=async (userName,email,password,phone,role)=>{
    const hashPassword=await bcrypt.hash(password,10)
    const registerDataQuery="INSERT INTO users (name,email,password,phone,role) VALUES ($1,$2,$3,$4,$5) RETURNING user_id"
    const registerResult=await db.query(registerDataQuery,[userName,email,hashPassword,phone,role])
    return registerResult
}

export const validatingUser=async (email,role)=>{
    const validateQuery="SELECT * FROM users WHERE email=$1 and role=$2"
    const validatingResult=await db.query(validateQuery,[email,role])
    return validatingResult
}

export const registerAddress=async (userId,address_line1,address_line2,city,state,pincode,country)=> {
    const registerAddressQuery="INSERT INTO user_address (user_id,address_line1,address_line2,city,state,pincode,country) values ($1,$2,$3,$4,$5,$6,$7) RETURNING address_id"
    const registerAddressResult=await db.query(registerAddressQuery,[userId,address_line1,address_line2,city,state,pincode,country])
    return registerAddressResult
}

export const registerRestaurantResult=async (restaurantName,managerId,addressId,phone)=>{
    const registerRestaurantQuery="INSERT INTO restaurants (name,manager_id,address_id,phone) values ($1,$2,$3,$4) returning restaurant_id"
    const registerRestaurant=await db.query(registerRestaurantQuery,[restaurantName,managerId,addressId,phone])
    return registerRestaurant
}

