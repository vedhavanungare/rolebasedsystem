"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const initializationFile_1 = require("../dbconfig/initializationFile");
class Subject extends sequelize_1.Model {
}
Subject.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    subjectName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    subjectCreatedBy: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'User',
            key: 'id'
        }
    },
    classId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Class',
            key: 'id'
        }
    },
    isDeleted: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize: initializationFile_1.sequelize,
    tableName: 'Subject',
    timestamps: true
});
// borrowredRecords.hasMany(Subject, { foreignKey: "id" });
// Subject.belongsTo(borrowredRecords, { foreignKey: "id" });
exports.default = Subject;
//# sourceMappingURL=subject.modal.js.map