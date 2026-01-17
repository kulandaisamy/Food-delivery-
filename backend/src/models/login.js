import db from "../db.js"

export const loginadminQuery=async (role,email)=>{
    const loginAdminQuery="SELECT * FROM users where role=$1 and email=$2"
    const loginOutput=await db.query(loginAdminQuery,[role,email])
    return loginOutput;
}

export const loginManagerQuery=async (email,role)=>{
    const loginManager="SELECT * FROM users WHERE email=$1 and role=$2"
    const loginManagerResult=await db.query(loginManager,[email,role])
    return loginManagerResult
}

export const customerLoginQuery=async (email,role)=>{
    const customerLogin="SELECT * FROM users WHERE email=$1 and role=$2"
    const customerLoginResult=await db.query(customerLogin,[email,role])
    return customerLoginResult
}

