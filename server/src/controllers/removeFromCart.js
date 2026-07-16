import Cart from  "../models/cart.js";
import asyncHandler from "../utils/asyncHandler.js"
import apiResponse from    "../utils/apiResponse.js"
import apiError from  "../utils/apiError.js"
import Product from "../models/product.js";
import httpStatus from "../constants/httpStatus.js"
import User from "../models/user.js";


export const removeFromCart=asyncHandler(async(req,res)=>{
const productId  =req.params.id;
      
        //product id requires
     if (!productId) {
       throw new apiError(httpStatus.BAD_REQUEST, "PRODUCT ID REQUIRED");
   }

           //is cat empty or not
       const cart = await Cart.findOne({ user: req.user._id });
       if(!cart || cart.items.length===0){
        throw new apiError(httpStatus.BAD_REQUEST,"cart is empty");
       }

            //if product not in user cart
        let cartItem= cart.items.find(item=>item.product.toString()===productId);
       if(!cartItem){
        throw new apiError(httpStatus.NOT_FOUND,"product not found in user cart");
       }
              
       //filter and remove item
        cart.items= cart.items.filter(item=>item.product.toString()!==productId);
       await cart.save();

     res.status(httpStatus.OK).json(new apiResponse(httpStatus.OK,cart,"item DELETED FROM cart successfully" ));
   

}
)