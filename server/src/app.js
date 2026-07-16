import express from 'express'
import cors from "cors"
const app=express();
app.use(cors());
app.use(express.json());
import authRoutes from "./routes/authRoutes.js"
import productRoutes from  "./routes/productRoutes.js";
import reviewRoutes from './routes/reviewRoutes.js';
import categoryRoutes from "./routes/categoryRoutes.js"
import cartRoutes from './routes/cartRoutes.js'
import errorMiddleware from './middleware/errorMiddleware.js';
import orderRoutes from "./routes/orderRoutes.js"
import profileRoutes from "./routes/profileRoutes.js"

app.use("/api/auth",authRoutes)
app.use("/api/product" , productRoutes)
app.use("/api/reviews", reviewRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/cart",cartRoutes)
app.use("/api/order", orderRoutes);
app.use("/api/user",profileRoutes)



export default app

app.use(errorMiddleware);