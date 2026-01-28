"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("./initializationFile");
//import all tables here
require("../principal/user.modal");
require("../class/class.modal");
require("../subjects/subject.modal");
;
(async () => {
    try {
        await initializationFile_1.sequelize.sync();
        console.log('Tables are created.');
    }
    catch (err) {
        console.error(err);
    }
})();
//# sourceMappingURL=syncFile.js.map