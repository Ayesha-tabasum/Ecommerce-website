import httpStatus from "../constants/httpStatus.js";
import Cart from "../models/cart.js"
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js"

export const getCart=asyncHandler(async (req,res) => {
    const cart=await Cart.findOne({user: req.user._id}).populate("items.product");
    console.log(cart);
    if(!cart){
        return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK,{items: []},"Cart is empty"))
    }

    res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK,cart,"Cart fetched successfully"))
})