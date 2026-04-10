import { db } from "../utils/constants.js";
const createTeacherTable = () => {
    const sql = `
    CREATE TABLE IF NOT EXISTS teachers(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT NOT NULL,
      address TEXT NOT NUll,
      email TEXT NOT NULL,
      qualification TEXT NULL,
      phoneNumber TEXT NOT NULL,
      imageUrl Text NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
    db.run(sql, (err) => {
        if (err) console.error("Teacher Table:", err.message);
        else console.log("Teachers table ready");
    });
}
export default createTeacherTable