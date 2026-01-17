import express from "express"
import {loginadmin,registerManager,loginManager,registerCustomer,customerLogin} from "../controllers/authController.js"


const router=express.Router()


router.post("/admin/login",loginadmin)
router.post("/manager/register",registerManager)
router.post("/manager/login",loginManager)
router.post("/customer/register",registerCustomer)
router.post("/customer/login",customerLogin)

export default router