

import { db}  from "../utils/constants.js";
const downloadTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS downloads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NUll,
      downloadUrl TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.run(sql, (err) => {
    if (err) console.error("Download Table:", err.message);
    else console.log("Download table ready");
  });
};
export default downloadTable;
     