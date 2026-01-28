"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_modal_1 = __importDefault(require("../principal/user.modal"));
const AppError_util_1 = require("../utils/AppError.util");
const bcrypt_1 = __importDefault(require("bcrypt"));
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email)
            return next(new AppError_util_1.AppError('Email was not received', 404));
        if (!password)
            return next(new AppError_util_1.AppError('Password was not received', 404));
        const chkUserExist = await user_modal_1.default.findOne({ where: { email: email } });
        if (!chkUserExist)
            return next(new AppError_util_1.AppError('User does not exist.', 400));
        const chkPassMatch = await bcrypt_1.default.compare(password, chkUserExist.password);
        if (!chkPassMatch)
            return next(new AppError_util_1.AppError('Password does not match.', 400));
        let token = await jsonwebtoken_1.default.sign({ email: email, password: password }, process.env.JWT_SECRET_KEY);
        res.setHeader("Auth", token);
        return res.status(200).json({
            success: true,
            error: false,
            data: chkUserExist.email,
            message: 'Login Successful'
        });
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
//# sourceMappingURL=auth.controller.js.map