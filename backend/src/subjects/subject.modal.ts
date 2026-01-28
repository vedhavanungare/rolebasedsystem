import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import { sequelize } from "../dbconfig/initializationFile";

class Subject extends Model<
    InferAttributes<Subject>,
    InferCreationAttributes<Subject>
> {
    declare id: CreationOptional<number>
    declare subjectName: string
    declare subjectCreatedBy: number
    declare classId: number
    declare isDeleted: boolean;
}

Subject.init({
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    subjectName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subjectCreatedBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'User',
            key: 'id'
        }
    },
    classId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Class',
            key: 'id'
        }
    },
    isDeleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize,
    tableName: 'Subject',
    timestamps: true
})

// borrowredRecords.hasMany(Subject, { foreignKey: "id" });
// Subject.belongsTo(borrowredRecords, { foreignKey: "id" });

export default Subject