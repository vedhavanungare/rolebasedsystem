import { InferAttributes, InferCreationAttributes, Model, CreationOptional } from "sequelize";
declare class Class extends Model<InferAttributes<Class>, InferCreationAttributes<Class>> {
    id: CreationOptional<number>;
    className: string;
    createdBy: number;
    isDeleted: boolean;
}
export default Class;
//# sourceMappingURL=class.modal.d.ts.map