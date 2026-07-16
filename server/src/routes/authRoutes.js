import { register , login,getCurrentUser} from "../controllers/authController.js";
import express from 'express'
console.log("register =", register);
console.log("login =", login);
import protect from "../middleware/authMiddleware.js";


const router=express.Router();

router.post("/login",login);
router.post("/register",register);
router.get("/me", protect, getCurrentUser)


export default router
