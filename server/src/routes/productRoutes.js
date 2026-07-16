import { getOne,getAllProduct,update,deleteOne,createProduct} from "../controllers/productController.js";
import express from 'express'
import protect from "../middleware/authMiddleware.js";
import { searchProduct } from "../controllers/productController.js";
import { addToWishList  ,getWishList, deleteWishList ,} from "../controllers/productController.js";

const router=express.Router();
router.post("/",protect,createProduct)

router.get("/",searchProduct)   
       
router.get("/getProducts" ,getAllProduct)

router.post("/addToWishList/:id",protect,addToWishList)
router.get("/getWishList",protect,getWishList)
router.delete("/deleteWishList/:id",protect,deleteWishList)

router.get("/:id" ,getOne)
router.put("/:id" ,protect,update)
router.delete("/:id" ,protect,deleteOne)

export default router