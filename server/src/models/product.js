import mongoose, { Schema, Types } from "mongoose";
import Category from "./category.js";
import Review from "./review.js";


const productSchema=new mongoose.Schema(
    {
        title: {
            type : String,
            required : true,
            trim: true
        },
        description : {
            type : String,
            required : true,
            trim: true,
        },
        price:{
            type : Number,
            required : true,
             min: 0,
        },
        category:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category"
        },
        reviews:[
            {
               type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
            }
        ],
            
        
        discountPrice:{
            type: Number,
           default: 0,
        },
        stock:{
            type: Number,
           default: 0,
           min: 0,
        },
        createdBy:{
             type : mongoose.Schema.Types.ObjectId,
              ref: "User",
              required: true
        },
        images:[{
            type : String,
        }]
    },
    {timestamps : true}
)




export default mongoose.model("Product",productSchema)