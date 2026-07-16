import mongoose from "mongoose";
const connectDB=async () => {
    try {
        const conn=await mongoose.connect(process.env.MONGO_URL);
        console.log(`mongodb connected : ${conn.connection.host}`)
    } catch (error) {
        console.log(`mongodb connection failed : ${error.message}` )
    }
    
    
}


export default connectDB