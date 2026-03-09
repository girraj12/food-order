import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password:hashedPassword,
      role: "USER" 
    });

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }
   
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save refresh token in cookie
    res.cookie("refreshToken",refreshToken,{
      httpOnly:true,
      secure:true,
      sameSite:"strict",
      maxAge:7*24*60*60*1000
    });

    res.json({
      message: "Login successful",
      accessToken
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }
};

export const logoutUser = async (req, res) => {
  res.clearCookie("refreshToken");

  res.json({
    message: "Logout successful"
 })
};

export const refreshToken = (req,res)=>{

  const token = req.cookies.refreshToken;
  console.log(token);
  if(!token){
    return res.status(401).json({message:"Refresh token missing"});
  }

  try{

    const decoded = jwt.verify(
      token,
      process.env.REFRESH_TOKEN_SECRET
    );

    console.log(decoded,"decoded");
    
    const newAccessToken = jwt.sign(
      { id: decoded.id },
      process.env.ACCESS_SECRET,
      { expiresIn:"15m" }
    );

    res.json({ accessToken:newAccessToken });

  }catch(err){
    res.status(403).json({message:"Invalid refresh token"});
  }

};
