import mongoose from "mongoose";
import { config } from "../config";

export const connectDB = async () => {
    try{
        await mongoose.connect(config.MONGO_URI);
        console.log("Connected to DB")
    }catch(error){
        console.log("Error connecting Database", error);
        process.exit(1);
    }
}