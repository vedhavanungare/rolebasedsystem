"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateTeacherEmail = exports.registerUser = exports.getAllTeachers = void 0;
const user_modal_1 = __importDefault(require("./user.modal"));
const AppError_util_1 = require("../utils/AppError.util");
const hashPass_util_1 = __importDefault(require("../utils/hashPass.util"));
const getAllTeachers = async (req, res, next) => {
    try {
        const allTeachers = await user_modal_1.default.findAll({ where: { role: 'teacher' } });
        if (allTeachers.length === 0)
            return next(new AppError_util_1.AppError('No Teachers found.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            data: allTeachers,
            message: 'Teachers fetched'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllTeachers = getAllTeachers;
const registerUser = async (req, res, next) => {
    try {
        const { email, password, role } = req.body;
        if (!email)
            return next(new AppError_util_1.AppError('Email is not received', 401));
        if (!password)
            return next(new AppError_util_1.AppError('Password is not received', 401));
        if (!role)
            return next(new AppError_util_1.AppError('Role is not received', 401));
        if (role === 'principal')
            return next(new AppError_util_1.AppError('You are not allowed to register a principal.', 401));
        const chkTeacherExist = await user_modal_1.default.findOne({ where: { email } });
        if (chkTeacherExist)
            return next(new AppError_util_1.AppError('User already exist with this email id.', 401));
        const hashPass = await (0, hashPass_util_1.default)(password);
        if (!hashPass)
            return next(new AppError_util_1.AppError('Problem occured while encrypting password.', 500));
        const createTeacher = await user_modal_1.default.create({ email, password: hashPass, role });
        if (!createTeacher)
            return next(new AppError_util_1.AppError('Problem occured while creating teacher.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            data: createTeacher,
            message: 'Teacher created successfully,'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.registerUser = registerUser;
const updateTeacherEmail = async (req, res, next) => {
    try {
        const { oldEmail, newEmail } = req.body;
        if (!oldEmail)
            return next(new AppError_util_1.AppError('Old Email was not received.', 400));
        if (!newEmail)
            return next(new AppError_util_1.AppError('New Email was not received.', 400));
        const [affectedRows] = await user_modal_1.default.update({ email: newEmail }, { where: { email: oldEmail } });
        if (affectedRows === null)
            return next(new AppError_util_1.AppError('Problem occured while updating email.', 500));
        return res.status(200).json({
            success: true,
            error: true,
            data: null,
            message: 'Email updated successfully.'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateTeacherEmail = updateTeacherEmail;
const deleteUser = async (req, res, next) => {
    try {
        const { email } = req.body;
        if (!email)
            return next(new AppError_util_1.AppError('Email was not received.', 400));
        const chkUserExist = await user_modal_1.default.findOne({ where: { email } });
        if (!chkUserExist)
            return next(new AppError_util_1.AppError('User does not exist.', 400));
        const deleteUser = await user_modal_1.default.update({ isDeleted: true }, { where: { email } });
        if (!deleteUser)
            return next(new AppError_util_1.AppError('Problem occured while deleting user.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            data: null,
            message: 'User deleted successfully.'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=principal.controller.js.map