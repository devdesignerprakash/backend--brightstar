import { ApiError } from "../utils/apiError.js";
import { db } from "../utils/constants.js";

class NoticeServices {
  static createNotice(data) {
    return new Promise((resolve, reject) => {
      const { title, description, noticeUrl } = data;
      if (!title || !description || !noticeUrl) {
        return reject(new Error("All fields are required"));
      }

      const checkSql = `SELECT * FROM notices WHERE title = ?`;

      db.get(checkSql, [title], (err, row) => {
        if (err) {
          return reject(err);
        }

        if (row) {
          return reject(
            new ApiError(409, "Notice already exists with this title"),
          );
        }

        const createSql = `
        INSERT INTO notices (title, description, noticeUrl) 
        VALUES (?, ?, ?)
      `;

        db.run(createSql, [title, description, noticeUrl], function (err) {
          if (err) {
            return reject(err);
          }
          const newId = this.lastID;
          const selectSql = `SELECT * FROM notices WHERE id = ?`;
          db.get(selectSql, [newId], (err, newRow) => {
            if (err) {
              return reject(err);
            }
            resolve({
              message: "Notice created successfully",
              notice: newRow,
            });
          });
        });
      });
    });
  }
  static getAllNotices() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM notices`;
      db.all(sql, [], (err, rows) => {
        if (err) {
          return reject(err);
        }
        resolve(rows);
      });
    });
  }
  static getNoticeById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM notices WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) {
          return reject(err);
        } else if (!row) {
          return reject(new ApiError(404, "Notice not found"));
        } else {
          resolve(row);
        } 
      });
    });
  }
  static updateNotice(id, data) {
    return new Promise((resolve, reject) => {

      if (!data || Object.keys(data).length === 0) {
        return reject(new ApiError(400, "No fields provided to update"));
      }

      const checkSql = `SELECT * FROM notices WHERE id = ?`;

      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new ApiError(500, "Database error while checking notice"));
        }

        if (!row) {
          return reject(new ApiError(404, "Notice not found"));
        }

        // 2. Whitelist allowed fields to prevent SQL injection via keys
        const allowedFields = ["title", "description", "noticeUrl"];

        const filteredData = Object.keys(data)
          .filter(key => allowedFields.includes(key))
          .reduce((obj, key) => {
            obj[key] = data[key];
            return obj;
          }, {});

        if (Object.keys(filteredData).length === 0) {
          return reject(new ApiError(400, "No valid fields provided to update"));
        }
        //mapping the fields
        const fields = Object.keys(filteredData)
          .map(key => `${key} = ?`)
          .join(", ");

        const values = [...Object.values(filteredData), id];

        const updateSql = `UPDATE notices SET ${fields} WHERE id = ?`;

        db.run(updateSql, values, function (err) {
          if (err) {
            return reject(new ApiError(500, "Database error while updating notice"));
          }

          // 3. Return updated row instead of just a message
          db.get(checkSql, [id], (err, updatedRow) => {
            if (err) {
              return reject(new ApiError(500, "Database error while fetching updated notice"));
            }
            resolve(updatedRow);
          });
        });
      });
    });
  }
  static deleteNotice(id) {
    return new Promise((resolve, reject) => {

      const checkSql = `SELECT * FROM notices WHERE id = ?`;

      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new ApiError(500, "Database error while checking notice"));
        }

        if (!row) {
          return reject(new ApiError(404, "Notice not found"));
        }

        const removeSql = `DELETE FROM notices WHERE id = ?`;

        db.run(removeSql, [id], function (err) {
          if (err) {
            return reject(new ApiError(500, "Error deleting notice"));
          }

          resolve({
            message: "Notice deleted successfully",
            changes: this.changes
          });
        });

      });

    });
  }
}

export default NoticeServices;
