import { sequelize } from "./initializationFile";
//import all tables here
import "../principal/user.modal";
import "../class/class.modal";
import "../subjects/subject.modal";

; (async () => {
    try {
        await sequelize.sync()
        console.log('Tables are created.');
    } catch (err) {
        console.error(err)
    }
})()