import { config } from "./config";
import express from "express";
import cors from "cors";
import router from "./routes/index"
import { errorHandler } from "./middlewares/errorHandler";
import { connectDB } from "./configurations/db";

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api", router);

app.use(errorHandler);

app.listen(config.PORT, () => {
    console.log(`App is running on PORT ${config.PORT}`);
})


