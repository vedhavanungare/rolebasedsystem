import { sequelize } from "../dbconfig/initializationFile";
import { DataTypes, InferAttributes, InferCreationAttributes, Model, CreationOptional } from "sequelize";

class Class extends Model<
    InferAttributes<Class>,
    InferCreationAttributes<Class>
> {
    declare id: CreationOptional<number>
    declare className: string
    declare createdBy: number
    declare isDeleted: boolean
}

Class.init({
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    className: {
        type: DataTypes.STRING,
        allowNull: false
    },
    createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'User',
            key: 'id'
        }   
    },
    isDeleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize,
    tableName: "Class",
    timestamps: true
})

export default Class