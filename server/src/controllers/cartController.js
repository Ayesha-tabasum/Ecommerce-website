import Cart from "../models/cart.js";
import asyncHandler from "../utils/asyncHandler.js"
import apiResponse from    "../utils/apiResponse.js"
import apiError from  "../utils/apiError.js"
import Product from "../models/product.js";
import httpStatus from "../constants/httpStatus.js"
import User from "../models/user.js";

/*------------------Add To Cart---------------*/ 
export const addToCart=asyncHandler(async (req,res) => {
    const {productId,quantity}=req.body;

    if(!productId){
     throw new apiError(httpStatus.BAD_REQUEST,"PRODUCT ID REQUIRED");
    }

    const user=await User.findById(req.user._id);
   if(!user){
      throw new apiError(httpStatus.NOT_FOUND,"USER NOT FOUND");
   }
    const product=await Product.findById(productId);

    // PRODUCT NOT EXISTS
    if(!product){
         throw new apiError(httpStatus.NOT_FOUND,"PRODUCT NOT FOUND",product);
    }

    let cart=await Cart.findOne({user: req.user._id});

     if(!cart){
         cart = await Cart.create({ user: req.user._id, items: [{ product: productId, quantity: quantity || 1 }],
    });
    }else{
                let itemIndex=cart.items.findIndex(item=>item.product.toString()===productId.toString());

     if(itemIndex > -1){
          cart.items[itemIndex].quantity+=quantity || 1
     }else{
          cart.items.push({product: productId,quantity: quantity|| 1});
     }
    await cart.save();
    }
    
    
     res.status(httpStatus.OK).json(new apiResponse(httpStatus.OK,cart,"item added to cart successfully"
     ));
   
    
})