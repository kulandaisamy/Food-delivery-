import express from "express"
import {adminAddRestaurant,adminAddMenuItems} from "../controllers/adminController.js"

const router=express.Router()

router.post("/admin/add-restaurant",adminAddRestaurant)
router.post("/admin/add-menu-Items",adminAddMenuItems)


export default router