import jwt from 'jsonwebtoken'
import userModal from '../principal/user.modal'
import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/AppError.util'
import { LoginType, UserType } from '../principal/user.type'
import hashPassword from '../utils/hashPass.util'
import bcrypt from 'bcrypt'

export const login = async (req: Request<{}, {}, LoginType>, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body

        if (!email) return next(new AppError('Email was not received', 404))
        if (!password) return next(new AppError('Password was not received', 404))

        const chkUserExist = await userModal.findOne({ where: { email: email } })
        if (!chkUserExist) return next(new AppError('User does not exist.', 400))

        const chkPassMatch = await bcrypt.compare(password, chkUserExist.password)
        if (!chkPassMatch) return next(new AppError('Password does not match.', 400))

        let token = await jwt.sign({ email: email, password: password }, process.env.JWT_SECRET_KEY!)
        res.setHeader("Auth", token)

        return res.status(200).json({
            success: true,
            error: false,
            data: chkUserExist.email,
            message: 'Login Successful'
        })

    } catch (error) {
        next(error)
    }
}