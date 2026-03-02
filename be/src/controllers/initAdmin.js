const bcrypt = require("bcrypt");
const User = require("../models/user");

const createDefaultAdmin = async () => {
  try {
    const email = "admin@gmail.com";

    const existingAdmin = await User.findOne({
      where: { email, role_id: 1 },
    });

    if (!existingAdmin) {
      const hashPassword = bcrypt.hashSync("123456", 10);

      await User.create({
        email: email,
        password: hashPassword,
        role_id: 1,
      });

      console.log("✅ Default admin created: admin@gmail.com / 123456");
    } else {
      console.log("⚡ Admin already exists");
    }
  } catch (err) {
    console.error("❌ Error creating default admin:", err);
  }
};

module.exports = createDefaultAdmin;
