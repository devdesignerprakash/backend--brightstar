

import { db}  from "../utils/constants.js";
const noticeTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS notices(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NUll,
      noticeUrl TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.run(sql, (err) => {
    if (err) console.error("Notice Table:", err.message);
    else console.log("Notice table ready");
  });
};
export default noticeTable;
