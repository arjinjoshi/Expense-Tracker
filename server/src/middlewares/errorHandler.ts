import { Request, Response, NextFunction } from "express"
import { errorResponse } from "../utils/responseHelper";
import { AppError } from "../utils/customError";
import { TokenExpiredError } from "jsonwebtoken";
import httpCodes from "../constants/httpCodes";


export const errorHandler = (
    error: AppError,
    req: Request, 
    res: Response,
    next: NextFunction
) => {
    const { status, message, details } = error;

    if(error instanceof TokenExpiredError){
        return errorResponse(res, {status: httpCodes.UNAUTHORIZED.statusCode, message: "Token Expired"})
    }

    return errorResponse(res, { status, message, details });

}