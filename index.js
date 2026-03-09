import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import router from "./api/routes/index.js";
dotenv.config();

mongoose.connect(process.env.MONGODB_URL);
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/routes", router);

app.listen(6000, () => {
  console.log("Server is ready");
});
