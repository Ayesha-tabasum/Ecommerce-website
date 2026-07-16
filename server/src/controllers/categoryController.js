import Category from "../models/category.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import httpStatus from "../constants/httpStatus.js";
import slugify from "slugify"

/*------------------------category create-------------------------*/
const createCategory=asyncHandler(async (req,res) => {
       const {name,image}=req.body;
       const categoryExists=await Category.findOne({name});
       if(categoryExists){
        throw new ApiError(httpStatus.BAD_REQUEST,"category already exists")
       }

       const category=await Category.create({name,image,slug: slugify(name)});

       return res.status(httpStatus.CREATED).json(new ApiResponse(
            httpStatus.CREATED,"CATEGORY CREATED SUCCESSFULLY",category
        ) )
})


/*------------------------get category-------------------------*/
const getCategory=asyncHandler(async (req,res) => {

       const category=await Category.find();
       return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK, category, "CATEGORY FETCHED SUCCESSFULLY"))
       
})


/*------------------------category update-------------------------*/
const updateCategory=asyncHandler(async (req,res) => {
    

       const category=await Category.findByIdAndUpdate(req.params.id,req.body,{new: true});
       if(!category){
        throw new ApiError(httpStatus.NOT_FOUND,"category not found")
       }
       return res.status(httpStatus.OK).json(new ApiResponse(
            httpStatus.OK,"CATEGORY UPDATED SUCCESSFULLY",category
       ))
})



/*------------------------category delete-------------------------*/
const deleteCategory=asyncHandler(async (req,res) => {

       const categoryExists=await Category.findByIdAndDelete(req.params.id);
       if(!categoryExists){
        throw new ApiError(httpStatus.NOT_FOUND,"category not found")
       }
       return res.status(httpStatus.OK).json(new ApiResponse(
            httpStatus.CREATED,"CATEGORY DELETED SUCCESSFULLY",categoryExists
       ))
})


export {updateCategory,createCategory,getCategory,deleteCategory}