// services/auth.service.js

import bcrypt from "bcryptjs"
import { db } from "../utils/constants.js"
class AuthServices {
  static login = async (data) => {
  if(!data||!data?.email||!data?.password){
    throw new Error("all fields are required")
  }
    const existUser = await new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM users WHERE email = ?`,
        [data?.email],
        (err, row) => {
          if (err) reject(err)
          else resolve(row)
        }
      )
    })

    if (!existUser) {
      const error = new Error("User does not exist")
      error.statusCode = 404
      throw error
    }
    const passwordMatch = await bcrypt.compare(
      data?.password,
      existUser.password
    )
    if (!passwordMatch) {
      const error = new Error("Invalid Credentials")
      error.statusCode = 401
      throw error
    }

    return existUser
  }

}
export default AuthServices;