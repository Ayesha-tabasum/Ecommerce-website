
import Order from "../models/order.js"
import Cart from "../models/cart.js"
import Product from "../models/product.js"
import httpStatus from "../constants/httpStatus.js"
import asyncHandler from "../utils/asyncHandler.js"
import apiResponse from    "../utils/apiResponse.js"
import apiError from    "../utils/ApiError.js"

const checkout=asyncHandler(async (req,res) => {
     const {name,Address,City,phoneNumber} =req.body;
     const { paymentMethod } =req.body;

     if(!name || ! Address ||! City||!phoneNumber){
        throw new apiError(httpStatus.BAD_REQUEST,"ALL FIELDS REQUIRED ");
     }

      if(!paymentMethod){
        throw new apiError(httpStatus.BAD_REQUEST,"PAYMENT METHOD REQUIRED ");
     }

     //CHECK USER CART AND POPULATE IT WITH PRODUCT DETAIL
     const cart=await Cart.findOne({user: req.user._id}).populate("items.product")
     if(!cart || cart.items.length===0){
        throw new apiError(httpStatus.BAD_REQUEST,"CART IS EMPTY ");
     }

     let orderItems=[];
     let totalPrice=0;

     //
     for(const item of cart.items){
       let product=item.product;
       if(!product){
         throw new apiError(httpStatus.NOT_FOUND,"PRODUCT NOT FOUND");
       }

       if(product.stock < item.quantity){
             throw new apiError(httpStatus.BAD_REQUEST," NOT SUFFICIENT STOCK");
       }

       
       orderItems.push({product: product._id, quantity: item.quantity, price: product.price})
       totalPrice+=product.price*item.quantity;

    }

    //ORDER CREATE
    const order=await Order.create({ user: req.user._id, orderItems,totalPrice,shippingAddress: {name,phoneNumber,Address,City},paymentMethod})


    //reduce stock of each product
    for(const item of cart.items){
         await Product.findByIdAndUpdate(item.product._id, {
            $inc: { stock: -item.quantity },
            });
    }

   
    cart.items = [];
    await cart.save();

    res.status(httpStatus.CREATED).json(
        new apiResponse(httpStatus.CREATED, order, "Order placed successfully")
    );
})

export default checkout