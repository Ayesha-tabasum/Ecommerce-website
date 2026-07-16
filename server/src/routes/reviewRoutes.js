import express from "express"
const router=express.Router();

import { addReview, deleteReview, getReview, updateReview } from "../controllers/reviewController.js";

router.post("/addReview" , addReview)
router.post("/getReview",getReview)
router.put("/updateReview",updateReview)
router.delete("/deleteReview",deleteReview)

export default router