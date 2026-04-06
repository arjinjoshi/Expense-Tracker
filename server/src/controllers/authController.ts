import { NextFunction, Request, Response } from "express";
import * as authServices from "../services/authServices"
import { successResponse } from "../utils/responseHelper";
import httpCodes from "../constants/httpCodes";
import { ValidatedRequest } from "../interfaces/validatorRequest";


export const register = async (
    req: ValidatedRequest, 
    res: Response, 
    next: NextFunction
) => {

    try {

      await authServices.register(req.validated?.body);

      return successResponse(res, { status: httpCodes.RESOURCE_CREATED.statusCode })

    }catch(error){
        next(error);
    }
}

export const login = async (
    req: ValidatedRequest,
    res: Response,
    next: NextFunction
) => {
    try{
        const response = await authServices.login(req.validated?.body);

        res.cookie("refreshToken", response.refreshToken);
        
        return successResponse(res, { data : response })

    }catch(error){
        next(error)
    }
}


export const refreshToken = async (
    req: ValidatedRequest,
    res: Response,
    next: NextFunction
) => {
    try{
        const response = await authServices.refreshToken(req.validated?.cookies);
        
        return successResponse(res, { data : response })

    }catch(error){
        next(error)
    }
}


export const logout = async (
    req: ValidatedRequest,
    res: Response,
    next: NextFunction
) => {
    try{
        const response = await authServices.logout(req.validated?.cookies);
        
        return successResponse(res, { data : response })

    }catch(error){
        next(error)
    }
}
export const logoutAll = async (
    req: ValidatedRequest,
    res: Response,
    next: NextFunction
) => {
    try{
        const response = await authServices.logoutAll(req.validated?.cookies);
        
        return successResponse(res, { data : response })

    }catch(error){
        next(error)
    }
}


