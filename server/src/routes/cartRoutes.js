import { addToCart } from "../controllers/cartController.js";
import { removeFromCart } from "../controllers/removeFromCart.js";
import protect from "../middleware/authMiddleware.js";
import { updateCart } from "../controllers/updateCartController.js";
import { getCart } from "../controllers/getCart.js";
import express from "express"
const router=express.Router()

router.post("/addToCart",protect,addToCart)
router.put("/updateCart/:id",protect, updateCart)
router.delete("/removeFromCart/:id",protect,removeFromCart)
router.get("/getCart",protect,getCart)


export default router