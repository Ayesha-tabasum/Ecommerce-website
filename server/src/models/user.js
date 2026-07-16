import mongoose from "mongoose";
import bcryptjs from "bcryptjs"
import product from "./product.js";


const userSchema=new mongoose.Schema(
    {
        name: {
            type : String,
            required : true,
            trim: true
        },
        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
        },
        password:{
            type : String,
            required : true
        },
        role: {
            type: String,
            default: "user",
            enum: ["user","admin"],
        },
        wishList:[{
            type : mongoose.Schema.Types.ObjectId,
            ref: "Product",
        }]

    },
    {timestamps : true}
)




export default mongoose.model("User",userSchema)