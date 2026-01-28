"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authenticate_middleware_1 = require("../middleware/authenticate.middleware");
const authorizeRole_middleware_1 = require("../middleware/authorizeRole.middleware");
const router = express_1.default.Router();
router.get('/getAllClass', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
router.post('/addClass', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
router.patch('/updateCLass', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
router.patch('/deleteClass', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
module.exports = router;
//# sourceMappingURL=class.routes.js.map