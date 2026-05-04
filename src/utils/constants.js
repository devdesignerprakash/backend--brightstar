

import dotenv from 'dotenv'
dotenv.config()
import sqlite3 from 'sqlite3'

export const EnvConfigurations = {
    PORT: process.env.PORT || 3000,
    USER: process.env.USER_EMAIL,
    PASSWORD: process.env.PASSWORD,
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
    NODE_ENV: process.env.NODE_ENV || 'development',
    CLOUDINARY_API_SECRET:process.env.CLOUDINARY_API_SECRET,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUD_NAME||"dtcfmkskf"
}
export const db = new sqlite3.Database("./db.sqlite");
