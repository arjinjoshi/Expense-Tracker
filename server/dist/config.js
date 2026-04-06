"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const requiredEnvs = ['REFRESH_TOKEN_SECRET', 'ACCESS_TOKEN_SECRET', 'MONGO_URI', 'PORT'];
requiredEnvs.forEach((eachEnv) => {
    if (!process.env[eachEnv]) {
        console.log(`Error: ${eachEnv} is missing in environment variables`);
        process.exit(1);
    }
});
exports.config = {
    PORT: Number(process.env.PORT) || 5000,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
    MONGO_URI: process.env.MONGO_URI
};
//# sourceMappingURL=config.js.map