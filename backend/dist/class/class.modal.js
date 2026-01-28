"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("../dbconfig/initializationFile");
const sequelize_1 = require("sequelize");
class Class extends sequelize_1.Model {
}
Class.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    className: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    createdBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'User',
            key: 'id'
        }
    },
    isDeleted: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize: initializationFile_1.sequelize,
    tableName: "Class",
    timestamps: true
});
exports.default = Class;
//# sourceMappingURL=class.modal.js.map