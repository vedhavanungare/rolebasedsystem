import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'
import { AppError } from "../utils/AppError.util";

export interface AuthRequest extends Request {
    user?: any
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1]

    if(!token) return next(new AppError('No token provided', 401))

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!)
        req.user = decoded
        next()
    } catch (error) {
        next(error)
    }
}