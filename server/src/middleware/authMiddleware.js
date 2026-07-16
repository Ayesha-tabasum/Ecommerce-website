import asyncHandler from "../utils/asyncHandler.js"

import jwt from "jsonwebtoken";
import User from "../models/user.js";
import httpStatus from "../constants/httpStatus.js";

const protect = asyncHandler(async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    try {
      const token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");

      return next();
    } catch (error) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        success: false,
        message: "Invalid token",
      });
    }
  }

  return res.status(httpStatus.UNAUTHORIZED).json({
    success: false,
    message: "Token missing",
  });
});

export default protect;