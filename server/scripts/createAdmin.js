// Run once:  npm run create-admin
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD) throw new Error("Set ADMIN_USERNAME and ADMIN_PASSWORD in .env");

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await Admin.findOneAndUpdate({ username: ADMIN_USERNAME }, { passwordHash }, { upsert: true });
  console.log("Admin ready:", ADMIN_USERNAME);
  await mongoose.disconnect();
}

run().catch((e) => { console.error(e.message); process.exit(1); });
