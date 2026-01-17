import {authMiddleware} from "../middleware/authMiddleware.js"
import {registerQuery,registerAddress,registerRestaurantResult} from "../models/RegisterUser.js"
import {addFoodItem,placeOrderQuery} from "../models/menuCardAndCard.js"


//admin add restaurant
export const adminAddRestaurant=async (authMiddleware,request, response)=>{
  
    const {managerName,email,password,phone,role,address1,address2,city,state,pincode,country,restaurantName}=request.body
    if(!managerName && !email && !password && !phone && !role && !address1 && !city && !state && !pincode && !country && !restaurantName){
        return response.status(400).send({message:"All Fields are required"})
    }
    const registerManagerResult=await registerQuery(managerName,email,password,phone,role)
    const managerId=registerManagerResult.rows[0].user_id
    
    const registerManagerAddress=await registerAddress(managerId,address1,address2,city,state,pincode,country)
    const addressId=registerManagerAddress.rows[0].address_id

    const registerRestaurant=await registerRestaurantResult(restaurantName,managerId,addressId,phone)
    if(registerManagerResult.rows.length===0 && registerManagerAddress.rows.length===0 && registerRestaurant.rows.length===0){
        return response.status(400).send({message:"No data Registered something went wrong"})
    }
    response.status(200).send({message:"Restaurant Registered Sucessfully"})

}


//admin add menu Items
export const adminAddMenuItems=async (authMiddleware,request,response)=>{
    const {restaurantId,foodName,description,price}=request.body
    if(!restaurantId && !foodName && !description && !price){
        return response.status(400).send({message:"All Fields are required"})
    }
    const addFoodItemResult=await addFoodItem(restaurantId,foodName,description,price)
    if(addFoodItemResult.rows.length===0){
        return response.status(400).send({message:"Food Item Not Added Something Went Wrong"})
    }
    response.status(200).send({message:"Food Item Added Successfully"})
}

//admin place order
export const adminPlaceOrder=async (authMiddleware,request,response)=>{
    const {role}=request.user
    if(role!=="admin"){
        return response.status(400).send({message:"Unauthorised Access"})
    }
    const {restaurantId,addressId,totalAmount,items,customerId}=request.body

    if(!items && items.length===0){
        return response.status(400).send({message:"No Items in order"})
    }
    if(!restaurantId && !addressId && !totalAmount && !customerId){
        return response.status(400).send({message:"Something went wrong"})
    }
    const placeOrderResult=await placeOrderQuery(customerId,restaurantId,addressId,totalAmount)
    const orderId=placeOrderResult.rows[0].order_id
     for(let item of items){
            const {foodId,quantity,price}=item
            await addOrderItemResult(orderId,foodId,quantity,price)
        }
    response.status(200).send({message:"Order Placed Successfully"})
}

