import bcrypt from "bcryptjs";
import User from "../models/user.js";
import ApiError from "../utils/ApiError.js";
import httpStatus from "../constants/httpStatus.js";


const registerUser=async (data) => {
    const { name,email,password } = data;

    //validation
    if(! name || !email || !password){
        throw new ApiError(httpStatus.BAD_REQUEST,"All fields required")
    }

          //if user already exists
    const userExists=await User.findOne({email})

    if(userExists){
        throw new ApiError(httpStatus.BAD_REQUEST,"user already exists");
    }

    const hashedPassword=await bcrypt.hash(password,10);  //password hashing
    const user=await User.create({name,email,password : hashedPassword})  //save in mongodb
    return  {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
};;

}

export default registerUser