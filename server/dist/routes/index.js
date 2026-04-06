"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authRouter_1 = __importDefault(require("../routes/authRouter"));
const router = (0, express_1.Router)();
router.use("/auth", authRouter_1.default);
// router.use("/users", userRoutes)
exports.default = router;
//# sourceMappingURL=index.js.map