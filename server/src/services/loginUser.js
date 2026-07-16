import asyncHandler from "../utils/asyncHandler.js";
import User from "../models/user.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";
import httpStatus from "../constants/httpStatus.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

const loginUser=async (data) => {
     const  { password ,email} = data;

     //check user exits or not
       let user=await User.findOne({ email});
       if( !user){
        throw new ApiError(httpStatus.NOT_FOUND,"User not found");
       }

  
       let isMatching=await bcrypt.compare(password,user.password)

       if(!isMatching){
        throw new ApiError(httpStatus.BAD_REQUEST,"PASSWORD IS INCORRECT")
       }

       let token=jwt.sign({id: user._id , role: user.role},
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXP}
      )

    
    return  {user,token}
}




export default loginUser