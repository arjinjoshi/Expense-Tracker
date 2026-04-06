"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorResponse = exports.successResponse = void 0;
const httpCodes_1 = __importDefault(require("../constants/httpCodes"));
const successResponse = (res, { status = 200, message = null, meta = null, data = null }) => {
    return res.status(status).json({
        success: true,
        data,
        message,
        meta
    });
};
exports.successResponse = successResponse;
const errorResponse = (res, { status = httpCodes_1.default.INTERNAL_SERVER_ERROR.statusCode, message = "Something went wrong", code = httpCodes_1.default.INTERNAL_SERVER_ERROR.message, details = null }) => {
    return res.status(status).json({
        success: false,
        data: null,
        message,
        error: {
            code,
            details
        }
    });
};
exports.errorResponse = errorResponse;
//# sourceMappingURL=responseHelper.js.map