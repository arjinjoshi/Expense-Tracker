"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const auth_1 = require("../constants/auth");
const UserModel_1 = __importDefault(require("../models/UserModel"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const auth_2 = require("../utils/auth");
const SessionModel_1 = __importDefault(require("../models/SessionModel"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const register = async (data) => {
    const { name, email, password } = data;
    const existingUser = await UserModel_1.default.findOne({
        email
    });
    if (existingUser) {
        throw new Error("User already exists");
    }
    const hashedPassword = await bcrypt_1.default.hash(password, auth_1.NUMBER_OF_SALT_ROUNDS);
    return await UserModel_1.default.create({ name, email, password: hashedPassword });
};
exports.register = register;
const login = async (data) => {
    const { email, password } = data;
    const user = await UserModel_1.default.findOne({
        email
    }).select("+password");
    if (!user) {
        throw new Error("User not found");
    }
    const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Invalid Password");
    }
    const accessToken = (0, auth_2.generateAccessToken)(user);
    const refreshToken = (0, auth_2.generateRefreshToken)(user);
    const refreshTokenHash = await bcrypt_1.default.hash(refreshToken, auth_1.NUMBER_OF_SALT_ROUNDS);
    const decoded = jsonwebtoken_1.default.decode(refreshToken);
    const expiryDate = new Date(decoded.exp);
    console.log(expiryDate);
    await SessionModel_1.default.create({
        userId: user._id,
        refreshToken: refreshTokenHash,
        expiresAt: expiryDate
    });
    return {
        accessToken,
        refreshToken,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    };
};
exports.login = login;
//# sourceMappingURL=authServices.js.map