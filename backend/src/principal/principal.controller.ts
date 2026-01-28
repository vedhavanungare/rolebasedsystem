import { Request, Response, NextFunction } from "express";
import userModal from "./user.modal";
import { AppError } from "../utils/AppError.util";
import { Next } from "mysql2/typings/mysql/lib/parsers/typeCast";
import hashPassword from "../utils/hashPass.util";
import { UserType } from "./user.type";

export const getAllTeachers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const allTeachers = await userModal.findAll({ where: { role: 'teacher' } })
        if (allTeachers.length === 0) return next(new AppError('No Teachers found.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            data: allTeachers,
            message: 'Teachers fetched'
        })
    } catch (error) {
        next(error)
    }
}

export const registerUser = async (req: Request<{}, {}, UserType>, res: Response, next: NextFunction) => {
    try {
        const { email, password, role } = req.body

        if (!email) return next(new AppError('Email is not received', 401))
        if (!password) return next(new AppError('Password is not received', 401))
        if (!role) return next(new AppError('Role is not received', 401))

        if (role === 'principal') return next(new AppError('You are not allowed to register a principal.', 401))

        const chkTeacherExist = await userModal.findOne({ where: { email } })
        if (chkTeacherExist) return next(new AppError('User already exist with this email id.', 401))

        const hashPass = await hashPassword(password)
        if (!hashPass) return next(new AppError('Problem occured while encrypting password.', 500))

        const createTeacher = await userModal.create({ email, password: hashPass, role })
        if (!createTeacher) return next(new AppError('Problem occured while creating teacher.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            data: createTeacher,
            message: 'Teacher created successfully,'
        })
    } catch (error) {
        next(error)
    }
}

export const updateTeacherEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { oldEmail, newEmail } = req.body
        if (!oldEmail) return next(new AppError('Old Email was not received.', 400))
        if (!newEmail) return next(new AppError('New Email was not received.', 400))

        const [affectedRows] = await userModal.update({ email: newEmail }, { where: { email: oldEmail } })

        if (affectedRows === null) return next(new AppError('Problem occured while updating email.', 500))

        return res.status(200).json({
            success: true,
            error: true,
            data: null,
            message: 'Email updated successfully.'
        })

    } catch (error) {
        next(error)
    }
}

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body

        if (!email) return next(new AppError('Email was not received.', 400))

        const chkUserExist = await userModal.findOne({ where: { email } })
        if (!chkUserExist) return next(new AppError('User does not exist.', 400))

        const deleteUser = await userModal.update({ isDeleted: true }, { where: { email } })
        if (!deleteUser) return next(new AppError('Problem occured while deleting user.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            data: null,
            message: 'User deleted successfully.'
        })
    } catch (error) {
        next(error)
    }
}