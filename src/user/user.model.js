import { db } from "../utils/constants.js";

const createUserTable = () => {
    const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
    db.run(sql, (err) => {
        if (err) console.error("User table error:", err.message);
        else console.log("Users table ready");
    });
}
export default createUserTable

