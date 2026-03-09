import express from "express";
const router = express.Router();

import { validateRequest } from "../middleware/auth.middleware.js";
import { registerSchema,loginSchema } from "../middleware/joi-validator.middleware.js";

import { registerUser,loginUser,logoutUser, refreshToken } from "../controllers/authController.js";
import { loginLimiter } from "../middleware/rateLimiter.js";

router.post(
  "/register",
  validateRequest(registerSchema),
  registerUser
);

router.post(
  "/login",
  loginLimiter,validateRequest(loginSchema),
  loginUser
);

router.post(
  "/logout",
  logoutUser
);

router.post(
  "/refresh-token", 
  refreshToken
);

export default router;