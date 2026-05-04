
import { ApiError } from '../utils/apiError.js';
import { ApiReponse } from '../utils/apiResponse.js';
import { db } from '../utils/constants.js';
class TeacherServices {
  static createTeacher(data) {
    
    return new Promise((resolve, reject) => {
      const { fullName, email, address, qualification = null, imageUrl = null, phoneNumber } = data
    if (!fullName || !email || !address) {
        return reject( new ApiError(400,"All fields are required"));
      }
      
      
      const sql = `INSERT INTO teachers (fullName,email,address, qualification, imageUrl,phoneNumber) values (?,?,?,?,?,?)`
      const checkSql = `SELECT * FROM teachers WHERE email = ?`;
      db.get(checkSql, [email], (err, row) => {
        if (err) {
          return reject(err);
        }

        if (row) {
          return reject(new ApiError(409, "Teacher Already Exist with this email"));
        }
        db.run(sql, [fullName, email, address, qualification, imageUrl, phoneNumber], function (err) {
          if (err) {
            reject(err);
          } else {
            resolve(new ApiReponse(this.lastID,201,"teacher created successfully"));
          }

        });
      });

    })
  }
  static getTeachers() {
    return new Promise((resolve, reject) => {

      const sql = `SELECT * FROM teachers`;

      db.all(sql, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
  static getTeacher(id) {
    return new Promise((resolve, reject) => {
      const checkSql = `SELECT * FROM teachers WHERE id = ?`;
      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new Error("Database Error"));
        }
        if (!row) {
          return reject(new ApiError(404, "Teacher Not found"))
        }
        resolve(row)
      })
    })
  }

  static updateTeacher(id, data) {
    return new Promise((resolve, reject) => {

      if (!data || Object.keys(data).length === 0) {
        return reject(new ApiError(400, "No fields provided to update"));
      }

      const checkSql = `SELECT * FROM teachers WHERE id = ?`;

      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new ApiError(500, "Database error while checking teacher"));
        }

        if (!row) {
          return reject(new ApiError(404, "Teacher not found"));
        }

        // 2. Whitelist allowed fields to prevent SQL injection via keys
        const allowedFields = ["fullName", "email", "address", "phoneNumber", "imageUrl", "qualification"];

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

        const updateSql = `UPDATE teachers SET ${fields} WHERE id = ?`;

        db.run(updateSql, values, function (err) {
          if (err) {
            return reject(new ApiError(500, "Database error while updating teacher"));
          }

          // 3. Return updated row instead of just a message
          db.get(checkSql, [id], (err, updatedRow) => {
            if (err) {
              return reject(new ApiError(500, "Database error while fetching updated teacher"));
            }
            resolve(updatedRow);
          });
        });
      });
    });
  }
  static deleteTeacher(id) {
    return new Promise((resolve, reject) => {

      const checkSql = `SELECT * FROM teachers WHERE id = ?`;

      db.get(checkSql, [id], (err, row) => {
        if (err) {
          return reject(new ApiError(500, "Database error while checking teacher"));
        }

        if (!row) {
          return reject(new ApiError(404, "Teacher not found"));
        }

        const removeSql = `DELETE FROM teachers WHERE id = ?`;

        db.run(removeSql, [id], function (err) {
          if (err) {
            return reject(new ApiError(500, "Error deleting teacher"));
          }

          resolve({
            message: "Teacher deleted successfully",
            changes: this.changes
          });
        });

      });

    });
  }


}
export default TeacherServices