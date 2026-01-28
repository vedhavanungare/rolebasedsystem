"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authorizeRole_middleware_1 = require("../middleware/authorizeRole.middleware");
const authenticate_middleware_1 = require("../middleware/authenticate.middleware");
const principal_controller_1 = require("./principal.controller");
const router = express_1.default.Router();
router.get('/getAllTeachers', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('principal'), principal_controller_1.getAllTeachers);
router.post('/registerTeacher', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('principal'), principal_controller_1.registerUser);
router.patch('/updateTeacherEmail', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('principal'), principal_controller_1.updateTeacherEmail);
router.patch('/deleteUser', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('principal'), principal_controller_1.deleteUser);
exports.default = router;
//# sourceMappingURL=principal.routes.js.map