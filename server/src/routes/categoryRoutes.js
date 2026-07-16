import express from "express"
const router=express.Router();
import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/authMiddleware.js";
import { createCategory,getCategory,updateCategory,deleteCategory } from "../controllers/categoryController.js";

router.post("/createCategory",protect,createCategory)
router.get("/getCategory",getCategory)
router.put("/updateCategory/:id",protect,updateCategory)
router.delete("/deleteCategory/:id",protect,deleteCategory)

export default router