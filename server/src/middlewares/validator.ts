import { Response, NextFunction } from 'express'
import { z } from 'zod'
import type { Source, ValidatedRequest } from '../interfaces/validatorRequest'
import { AppError } from '../utils/customError'
import httpCodes from '../constants/httpCodes'

export const validate =
  (schema: z.ZodType<any>, source: Source) =>
  (req: ValidatedRequest, res: Response, next: NextFunction) => {

    const result = schema.safeParse(req[source])

    if (!result.success) {
      throw new AppError(httpCodes.BAD_REQUEST.message, httpCodes.BAD_REQUEST.statusCode, result.error.issues.map(item => item.path + ": " + item.message));
    }

    if (!req.validated) req.validated = {}

    req.validated[source] = result.data

    next()
  }
