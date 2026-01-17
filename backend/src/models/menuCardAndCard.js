import db from "../db.js"

export const addFoodItem=async (restaurantId,foodName,description,price)=>{
    const addFoodItemQuery="INSERT INTO food_items (restaurant_id,name,description,price) values ($1,$2,$3,$4) returning food_id"
    const addFoodItemResult=await db.query(addFoodItemQuery,[restaurantId,foodName,description,price])
    return addFoodItemResult
}

export const placeOrderQuery=async (userId,restaurantId,addressId,totalAmount)=>{
    const orderQuery="INSERT INTO orders (customer_id,restaurant_id,address_id,total_amount) values ($1,$2,$3,$4) returning order_id"
    const placeOrderResult=await db.query(orderQuery,[userId,restaurantId,addressId,totalAmount])
    return placeOrderResult
}

export const addOrderItemResult=async (orderId,foodId,quantity,price)=>{
    const addOrderItemQuery="INSERT INTO order_items(order_id,food_id,quantity,price) values ($1,$2,$3,$4) returning order_iten_id"
    const addOrderItemResult=await db.query(addOrderItemQuery,[orderId,foodId,quantity,price])
    return addOrderItemResult
}