
import dotenv from "dotenv"
import connectDB from "./src/config/db.js";
dotenv.config();
import cors from "cors"
import app from "./src/app.js";





connectDB();

app.listen(process.env.PORT,()=>{
    console.log(`app listening on port ${process.env.PORT}`);
})