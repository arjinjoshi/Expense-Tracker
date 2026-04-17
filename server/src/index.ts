import { config } from "./config";
import express from "express";
import cors from "cors";
import router from "./routes/index"
import { errorHandler } from "./middlewares/errorHandler";
import { connectDB } from "./configurations/db";
import cookieParser from "cookie-parser";

const app = express();

app.use(
    cors({
      origin: "http://localhost:5173", 
      credentials: true,                
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "Cache-Control"],
    })
);

app.use(express.json());
connectDB();


app.use(cookieParser());

app.use("/api", router);

app.use(errorHandler);

app.listen(config.PORT, () => {
    console.log(`App is running on PORT ${config.PORT}`);
})


