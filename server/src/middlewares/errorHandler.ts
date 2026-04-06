import { Request, Response, NextFunction } from "express"
import { errorResponse } from "../utils/responseHelper";
import { AppError } from "../utils/customError";


export const errorHandler = (
    error: AppError,
    req: Request, 
    res: Response,
    next: NextFunction
) => {
    const { status, message, details } = error;

    return errorResponse(res, { status, message, details });

}