import { Sequelize } from "sequelize";


export const sequelize = new Sequelize('schoolsDatabase', 'root', 'Root@123', {
    host: 'localhost',
    dialect: 'mysql'
})
