import Cart from "../models/cart.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import httpStatus from "../constants/httpStatus.js";
import Product from "../models/product.js";


export const updateCart=asyncHandler(async (req,res) => {
      const {quantity} =req.body;
      const productId=req.params.id;

      if(!productId){
        throw new ApiError(httpStatus.BAD_REQUEST,"PRODUCT ID REQUIRED")
      }

      if(!quantity || quantity<1){
        throw new ApiError(httpStatus.BAD_REQUEST,"quantity must be greater than zero")
      }

      //CHECK CART EXISTS OR NOT
      let cart=await Cart.findOne({user: req.user._id});
      if(!cart  || cart.items.length===0){
        throw new ApiError(httpStatus.BAD_REQUEST,"CART IS EMPTY");
      }

      //CHECK WHETHER PRODUCT EXISTS IN CART OR NOT
      let itemIndex=cart.items.findIndex(item=>item.product.toString()===productId)

      if(itemIndex === -1){
         throw new ApiError(httpStatus.NOT_FOUND," PRODUCT NOT FOUND IN CART ");
      }

      //check product stock

      const product=await Product.findById(productId);
      if(!product){
             throw new ApiError(httpStatus.NOT_FOUND," PRODUCT NOT FOUND  ");
      }
      
      if(product.stock< quantity){
        throw new ApiError(httpStatus.BAD_REQUEST,"NOT SUFFICIENT STOCK");
      }
            cart.items[itemIndex].quantity=quantity;
             await cart.save();
      
      
      return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK,cart,"CART UPDATED SUCCESSFULLY"))
})