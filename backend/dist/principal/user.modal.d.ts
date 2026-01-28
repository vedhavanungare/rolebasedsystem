import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
declare class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    id: CreationOptional<number>;
    email: string;
    password: string;
    role: 'principal' | 'teacher' | 'student' | 'guest';
    isDeleted: CreationOptional<boolean>;
}
export default User;
//# sourceMappingURL=user.modal.d.ts.map