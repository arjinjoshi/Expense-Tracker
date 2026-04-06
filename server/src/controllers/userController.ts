import { Request, Response, NextFunction } from "express";
import { successResponse } from "../utils/responseHelper";
import * as userServices from "../services/userServices";


export const getAll = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try{
        const response = await userServices.getAll();
        return successResponse(res, { data: response })
    }catch(error){
        next(error);
    }
}