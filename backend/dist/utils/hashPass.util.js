"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt_1 = __importDefault(require("bcrypt"));
const saltRounds = 10;
const hashPassword = async (pass) => {
    try {
        const hashedPass = await bcrypt_1.default.hashSync(pass, saltRounds);
        return hashedPass;
    }
    catch (error) {
        throw new Error('Problem occured while hashing password.');
    }
};
exports.default = hashPassword;
//# sourceMappingURL=hashPass.util.js.map