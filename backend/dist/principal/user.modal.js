"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("../dbconfig/initializationFile");
const sequelize_1 = require("sequelize");
class User extends sequelize_1.Model {
}
User.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    email: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: sequelize_1.DataTypes.ENUM('principal', 'teacher', 'guest'),
        defaultValue: 'guest'
    },
    isDeleted: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize: initializationFile_1.sequelize,
    tableName: "User",
    timestamps: true
});
exports.default = User;
//# sourceMappingURL=user.modal.js.map