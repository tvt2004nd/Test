const bcrypt = require("bcrypt");
const Role = require("../models/role");
const Order_State = require("../models/order_state");
const User = require("../models/user");

module.exports = {
  createRecordsDefault: async () => {
    try {
      // ===== ROLE =====
      let roleAdmin = await Role.findOne({ where: { role_id: 1 } });
      if (!roleAdmin) {
        await Role.create({ role_id: 1, role_name: "admin" });
      }

      let roleCustomer = await Role.findOne({ where: { role_id: 2 } });
      if (!roleCustomer) {
        await Role.create({ role_id: 2, role_name: "customer" });
      }

      // ===== ORDER STATE =====
      const states = [
        { state_id: 1, state_name: "Chờ Xác Nhận" },
        { state_id: 2, state_name: "Đã Xác Nhận" },
        { state_id: 3, state_name: "Đang Vận Chuyển" },
        { state_id: 4, state_name: "Đã Giao" },
        { state_id: 5, state_name: "Đã Hủy" },
        { state_id: 6, state_name: "Hủy Bởi Shop" },
      ];

      for (let state of states) {
        let existing = await Order_State.findOne({
          where: { state_id: state.state_id },
        });
        if (!existing) {
          await Order_State.create(state);
        }
      }

      // ===== DEFAULT ADMIN =====
      const email = "admin@gmail.com";

      let admin = await User.findOne({
        where: { email, role_id: 1 },
      });

      if (!admin) {
        const hashPassword = bcrypt.hashSync("123456", 10);

        await User.create({
          email: email,
          password: hashPassword,
          role_id: 1,
        });

        console.log("✅ Default admin created");
        console.log("Email: admin@gmail.com");
        console.log("Password: 123456");
      } else {
        console.log("⚡ Default admin already exists");
      }
    } catch (err) {
      console.log(err);
    }
  },
};
