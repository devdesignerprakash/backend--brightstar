import { ApiError } from "../utils/apiError.js";
import { db } from "../utils/constants.js";

class DownloadServices {
  static createDownload(data) {
    return new Promise((resolve, reject) => {
      const { title, description, downloadUrl } = data;
      if (!title || !description || !downloadUrl) {
        return reject(new Error("All fields are required"));
      }

      const checkSql = `SELECT * FROM downloads WHERE title = ?`;

      db.get(checkSql, [title], (err, row) => {
        if (err) {
          return reject(err);
        }

        if (row) {
          return reject(
            new ApiError(409, "Download already exists with this title"),
          );
        }

        const createSql = `
        INSERT INTO downloads (title, description, noticeUrl) 
        VALUES (?, ?, ?)
      `;

        db.run(createSql, [title, description, noticeUrl], function (err) {
          if (err) {
            return reject(err);
          }
          const newId = this.lastID;
          const selectSql = `SELECT * FROM downloads WHERE id = ?`;
          db.get(selectSql, [newId], (err, newRow) => {
            if (err) {
              return reject(err);
            }
            resolve({
              message: "Download created successfully",
              download: newRow,
            });
          });
        });
      });
    });
  }
  static getAllDownloads() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM downloads`;
      db.all(sql, [], (err, rows) => {
        if (err) {
          return reject(err);
        }
        resolve(rows);
      });
    });
  }
  static getDownloadById(id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM downloads WHERE id = ?`;
      db.get(sql, [id], (err, row) => {
        if (err) {
          return reject(err);
        } else if (!row) {
          return reject(new ApiError(404, "Download not found"));
        } else {
          resolve(row);
        } 
      });
    });
  }
  static updateDownload(id, data) {
    return new Promise((resolve, reject) => {

      if (!data || Object.keys(data).length === 0) {
        return reject(new ApiError(400, "No fields provided to update"));
      }

      const checkSql = `SELECT * FROM downloads WHERE id = ?`;

      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new ApiError(500, "Database error while checking download"));
        }

        if (!row) {
          return reject(new ApiError(404, "Download not found"));
        }

        // 2. Whitelist allowed fields to prevent SQL injection via keys
        const allowedFields = ["title", "description", "downloadUrl"];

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

        const updateSql = `UPDATE downloads SET ${fields} WHERE id = ?`;

        db.run(updateSql, values, function (err) {
          if (err) {
            return reject(new ApiError(500, "Database error while updating download"));
          }

          // 3. Return updated row instead of just a message
          db.get(checkSql, [id], (err, updatedRow) => {
            if (err) {
              return reject(new ApiError(500, "Database error while fetching updated download"));
            }
            resolve(updatedRow);
          });
        });
      });
    });
  }
  static deleteDownload(id) {
    return new Promise((resolve, reject) => {

      const checkSql = `SELECT * FROM downloads WHERE id = ?`;

      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new ApiError(500, "Database error while checking download"));
        }

        if (!row) {
          return reject(new ApiError(404, "Download not found"));
        }

        const removeSql = `DELETE FROM downloads WHERE id = ?`;

        db.run(removeSql, [id], function (err) {
          if (err) {
            return reject(new ApiError(500, "Error deleting download"));
          }

          resolve({
            message: "Download deleted successfully",
            changes: this.changes
          });
        });

      });

    });
  }
}

export default DownloadServices;
