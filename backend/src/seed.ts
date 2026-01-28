import { sequelize } from "./dbconfig/initializationFile";
import User from "./principal/user.modal";
import bcrypt from "bcrypt";

async function seed() {
  try {
    await sequelize.query("SET FOREIGN_KEY_CHECKS = 0");
    await sequelize.sync({ force: true });
    await sequelize.query("SET FOREIGN_KEY_CHECKS = 1");

    const password = bcrypt.hashSync("123456", 10);

    await User.create({
      email: "admin@gmail.com",
      password,
      role: "principal",
    });

    console.log("Seed completed");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();
