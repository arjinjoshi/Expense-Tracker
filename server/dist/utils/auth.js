"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessToken = exports.generateRefreshToken = void 0;
const config_1 = require("../config");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generateRefreshToken = (user) => {
    return jsonwebtoken_1.default.sign({
        userId: user._id,
        email: user.email
    }, config_1.config.REFRESH_TOKEN_SECRET, {
        expiresIn: '15d'
    });
};
exports.generateRefreshToken = generateRefreshToken;
const generateAccessToken = (user) => {
    return jsonwebtoken_1.default.sign({
        userId: user._id,
        email: user.email
    }, config_1.config.ACCESS_TOKEN_SECRET, {
        expiresIn: '10m'
    });
};
exports.generateAccessToken = generateAccessToken;
//# sourceMappingURL=auth.js.map