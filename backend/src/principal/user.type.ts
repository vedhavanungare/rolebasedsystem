export enum Role {
    PRINCIPAL = "principal",
    TEACHER = "teacher",
}

export interface UserType {
    email: string,
    password: string
    role: Role,
}

export interface LoginType {
    email: string,
    password: string
}