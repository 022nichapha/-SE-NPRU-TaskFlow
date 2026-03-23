// backend/config/db.js
const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected...");
  } catch (err) {
    console.error("❌ DB Error:", err.message);
    // process.exit(1); <--- ปิดบรรทัดนี้ไว้ก่อน เพื่อไม่ให้ Server ดับเวลาต่อเน็ตไม่ได้
  }
};
module.exports = connectDB;
