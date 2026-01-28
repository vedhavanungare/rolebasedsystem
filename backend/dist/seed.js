"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("./dbconfig/initializationFile");
const user_modal_1 = __importDefault(require("./principal/user.modal"));
const bcrypt_1 = __importDefault(require("bcrypt"));
async function seed() {
    try {
        await initializationFile_1.sequelize.query("SET FOREIGN_KEY_CHECKS = 0");
        await initializationFile_1.sequelize.sync({ force: true });
        await initializationFile_1.sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
        const password = bcrypt_1.default.hashSync("123456", 10);
        await user_modal_1.default.create({
            email: "admin@gmail.com",
            password,
            role: "principal",
        });
        console.log("Seed completed");
        process.exit(0);
    }
    catch (error) {
        console.error(error);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map