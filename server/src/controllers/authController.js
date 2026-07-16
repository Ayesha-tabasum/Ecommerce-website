import registerUser from "../services/register.js";
import httpStatus from "../constants/httpStatus.js";
import asyncHandler from "../utils/asyncHandler.js";
import loginUser from "../services/loginUser.js";
import ApiResponse from "../utils/apiResponse.js";

//register user

const register=asyncHandler(async (req,res) => {
     const user=await registerUser(req.body);
     res.status(httpStatus.CREATED).json({
        success: true,
        message: "user registered successfully",
        user
     })
})

export default register


//login user


const login=asyncHandler(async (req,res) => {
    const response=await loginUser(req.body);
    return res.status(httpStatus.OK).json(new ApiResponse(httpStatus.OK,response,{success : true}));
})

const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Current user fetched successfully",
    data: {
      user: req.user,
    },
  });
});
export { login, register ,getCurrentUser};

