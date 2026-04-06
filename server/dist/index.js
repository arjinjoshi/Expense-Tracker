"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const index_1 = __importDefault(require("./routes/index"));
const errorHandler_1 = require("./middlewares/errorHandler");
const db_1 = require("./configurations/db");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
(0, db_1.connectDB)();
app.use("/api", index_1.default);
app.use(errorHandler_1.errorHandler);
app.listen(config_1.config.PORT, () => {
    console.log(`App is running on PORT ${config_1.config.PORT}`);
});
//# sourceMappingURL=index.js.map