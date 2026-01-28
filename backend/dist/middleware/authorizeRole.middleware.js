"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = void 0;
const AppError_util_1 = require("../utils/AppError.util");
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user)
            return next(new AppError_util_1.AppError('Unauthorized.', 401));
        if (!allowedRoles.includes(req.user.role))
            return next(new AppError_util_1.AppError('Access denied.', 403));
        next();
    };
};
exports.authorize = authorize;
//# sourceMappingURL=authorizeRole.middleware.js.map