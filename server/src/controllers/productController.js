import httpStatus from "../constants/httpStatus.js";
import Product from "../models/product.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import User from "../models/user.js";

/*========================= 


                           PRODUCT CRUD API 

                       ===================================*/

//product create
const createProduct = asyncHandler(async (req, res) => {
  const products = await Product.create({
    ...req.body,
    createdBy: req.user._id,
  });
  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(httpStatus.OK, products, "products created successfully"),
    );
});

//get all product

const getAllProduct = asyncHandler(async (req, res) => {
  const products = await Product.find().populate("category","name").select("title description price category reviews discountPrice images");
  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(httpStatus.OK, products, "products fetched successfully"),
    );
});



//get one product
const getOne = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category","name").populate({path: "reviews",populate:{
    path: "user",
    select: "name"
  }});
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, "product not found");
  }
  return res
    .status(httpStatus.OK).json(new ApiResponse(httpStatus.OK, product, "product fetched successfully"),
    );
});

//delete product
const deleteOne = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, "product not found");
  }
  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(httpStatus.OK, product, "product deleted successfully"),
    );
});

//update product
const update = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, "product not found");
  }
  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(httpStatus.OK, product, "product updated successfully"),
    );
});

export { deleteOne, update, getAllProduct, getOne, createProduct };

/*========================= 


                           SEARCHING  +   PAGINATION  +    FILTER        + SORTING 

                       ===================================*/

//search

export const searchProduct = asyncHandler(async (req, res) => {
  const { search, sort, category, minPrice, maxPrice } = req.query;
  let query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }
  if (category) query.category = category;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  let sortOption = {};
  switch (sort) {
    case "price-asc": sortOption.price = 1; break;
    case "price-des": sortOption.price = -1; break;
    case "newest": sortOption.createdAt = -1; break;
    case "oldest": sortOption.createdAt = 1; break;
    case "title-asc": sortOption.title = 1; break;
    case "title-desc": sortOption.title = -1; break;
    default: sortOption.createdAt = -1;
  }

  const currentPage = Number(req.query.page) || 1;
  const pageLimit = Number(req.query.limit) || 5;
  const skip = (currentPage - 1) * pageLimit;

  const totalProduct = await Product.countDocuments(query);
  const products = await Product.find(query).sort(sortOption).skip(skip).limit(pageLimit);

  return res.status(httpStatus.OK).json(
    new ApiResponse(httpStatus.OK, "product find truly", {
      products,
      pagination: { totalProducts: totalProduct, currentPage, totalPage: Math.ceil(totalProduct / pageLimit), pageLimit },
    })
  );
});


/*========================= 


                           WISHLIST  ( ADD   +  GET  + DELETE )

                       ===================================*/

//wishlist add
const addToWishList = asyncHandler(async (req, res) => {
  let productId = req.params.id;
  let product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, "product not found");
  }
  let user = await User.findById(req.user._id);
  let wishListExist = user.wishList.includes(productId);
  if (wishListExist) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "product already exists in user wishlist",
    );
  }
  user.wishList.push(productId);
  await user.save();

  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(
        httpStatus.OK,
        "PRODUCT ADDED SUCCESSFULLY IN WISHLIST",
        user.wishList,
      ),
    );
});

//get wishlist
const getWishList = asyncHandler(async (req, res) => {
  let user = await User.findById(req.user._id).populate("wishList");
  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(
        httpStatus.OK,
        "PRODUCT FETCHED SUCCESSFULLY IN WISHLIST",
        user.wishList,
      ),
    );
});

//delete wishlist
const deleteWishList = asyncHandler(async (req, res) => {
  let productId = req.params.id;
  let user = await User.findById(req.user._id);
  let exists = await user.wishList.includes(productId);
  if (!exists) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Product not found in wishlist");
  }
  user.wishList.pull(productId);
  await user.save();
  return res
    .status(httpStatus.OK)
    .json(
      new ApiResponse(
        httpStatus.OK,
        "PRODUCT DELETED SUCCESSFULLY IN WISHLIST",
        user.wishList,
      ),
    );
});


export {deleteWishList ,getWishList, addToWishList}
