import { Response } from "express";
interface SuccessParams {
    status?: number;
    message?: string | null;
    meta?: any;
    data?: any;
}
interface ErrorParams {
    status?: number;
    message?: string | null;
    code?: string;
    details?: any;
}
export declare const successResponse: (res: Response, { status, message, meta, data }: SuccessParams) => Response<any, Record<string, any>>;
export declare const errorResponse: (res: Response, { status, message, code, details }: ErrorParams) => Response<any, Record<string, any>>;
export {};
//# sourceMappingURL=responseHelper.d.ts.map