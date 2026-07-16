import asyncHandler from "../utils/asyncHandler.js";
import Product from "../models/product.js";
import Review from "../models/review.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js"
import httpStatus from "../constants/httpStatus.js"
import slugify from "slugify"




/*------------------------ADD REVIEW------------------------*/

export const  addReview=asyncHandler(async (req,res) => {
    const {productID,rating ,comment} =req.body;

    const product=await Product.findById(productID);

    //check product exists or not
    if(!product){
        throw new ApiError(httpStatus.NOT_FOUND,"PRODUCT NOT FOUND");
    }

    const alreadyExists=await Review.findOne({product : productID,user: req.user._id});

    //check whether user review that product before or not

    if(alreadyExists){
          throw new ApiError(httpStatus.BAD_REQUEST,"user already reviewed this product")
    }

    let review=await Review.create({product: productID,user: req.user._id,rating,comment});

    return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.CREATED,"user reviewed successfully",review));
})




/*---------------------------------GET REVIEW--------------------------------*/
export const getReview = asyncHandler(async (req, res) => {
    const { productID } = req.body;
    const reviews = await Review.find({ product: productID }).populate("user", "name");
    return res.status(httpStatus.OK).json(
        new ApiResponse(httpStatus.OK, "REVIEWS FETCHED SUCCESSFULLY", reviews)
    );
});



/*---------------------------------UPDATED REVIEW--------------------------------*/
export const  updateReview=asyncHandler(async (req,res) => {
    const {productID, ...updatedData} =req.body;
         let review=await Review.findOneAndUpdate({product: productID,user: req.user._id},updatedData,{new: true});
      if(!review){
        throw new ApiError(httpStatus.NOT_FOUND,"REVIEW NOT FOUND");
    }
     return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK,"REVIEWS UPDATED SUCCESSFULLY",
        review
     ))
}
)


/*---------------------------------UPDATED REVIEW--------------------------------*/
export const  deleteReview=asyncHandler(async (req,res) => {
    const {productID} =req.body;
     let review=await Review.findOneAndDelete({product: productID, user: req.user._id});
      if(!review){
        throw new ApiError(httpStatus.NOT_FOUND,"REVIEW NOT FOUND");
    }
     return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK,"REVIEWS DELETED SUCCESSFULLY",
        review
     ))
}
)



