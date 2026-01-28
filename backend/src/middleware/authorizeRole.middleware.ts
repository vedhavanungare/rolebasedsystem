import { Response, NextFunction } from "express";
import { AuthRequest } from "./authenticate.middleware";
import { AppError } from "../utils/AppError.util";

export const authorize = (...allowedRoles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user) return next(new AppError('Unauthorized.', 401))

        if (!allowedRoles.includes(req.user.role)) return next(new AppError('Access denied.', 403))

        next()
    }
}