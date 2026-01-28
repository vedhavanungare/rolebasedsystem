"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authenticate_middleware_1 = require("../middleware/authenticate.middleware");
const authorizeRole_middleware_1 = require("../middleware/authorizeRole.middleware");
const router = express_1.default.Router();
router.get('/getAllSubjects', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
router.post('/addSubject', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
router.patch('/updateSubject', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
router.patch('/deleteSubject', authenticate_middleware_1.authenticate, (0, authorizeRole_middleware_1.authorize)('teacher'), () => { });
module.exports = router;
//# sourceMappingURL=subject.routes.js.map