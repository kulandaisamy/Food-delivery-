import {authMiddleware} from "../middleware/authMiddleware.js"
import {placeOrderQuery,addOrderItemResult} from "../models/menuCardAndCard.js"

//admin place order
export const placeOrder=async (authMiddleware,request,response)=>{
    const {userId}=request.user
    const {restaurantId,addressId,totalAmount,items}=request.body
    if(!items && items.length===0){
        return response.status(400).send({message:"No Items in order"})
    }
    if(!restaurantId && !addressId && !totalAmount){
        return response.status(400).send({message:"Something went wrong"})
    }
    const placeOrderResult=await placeOrderQuery(userId,restaurantId,addressId,totalAmount)
    if(placeOrderResult.rows.length===0){
        return response.status(400).send({message:"Order Not Placed something went wrong"})
    }
    const orderId=placeOrderResult.rows[0].order_id
    for(let item of items){
        const {foodId,quantity,price}=item
        await addOrderItemResult(orderId,foodId,quantity,price)
    }
    response.status(200).send({message:"Order Placed Successfully"})
}