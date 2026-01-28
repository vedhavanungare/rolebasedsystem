export declare enum Role {
    PRINCIPAL = "principal",
    TEACHER = "teacher",
    STUDENT = "student"
}
export interface UserType {
    email: string;
    password: string;
    role: Role;
}
export interface LoginType {
    email: string;
    password: string;
}
//# sourceMappingURL=user.type.d.ts.map