import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  handler: (req, res) => {
    res.status(429).json({
      status: false,
      message: "Too many login attempts",
    });
  }
});
