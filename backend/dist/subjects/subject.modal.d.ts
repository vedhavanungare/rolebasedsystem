import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
declare class Subject extends Model<InferAttributes<Subject>, InferCreationAttributes<Subject>> {
    id: CreationOptional<number>;
    subjectName: string;
    subjectCreatedBy: number;
    classId: number;
    isDeleted: boolean;
}
export default Subject;
//# sourceMappingURL=subject.modal.d.ts.map