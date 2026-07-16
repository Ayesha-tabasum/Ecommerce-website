import protect from "../middleware/authMiddleware.js";
import checkout from "../controllers/checkoutController.js";
import express from "express"
const router=express.Router()

router.post("/checkout",protect,checkout)

export default router