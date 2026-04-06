"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const responseHelper_1 = require("../utils/responseHelper");
const errorHandler = (error, req, res, next) => {
    const { status, message } = error;
    return (0, responseHelper_1.errorResponse)(res, { status, message });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map