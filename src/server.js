import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import { db, EnvConfigurations } from './utils/constants.js';
import { databaseConnection } from './config/db.js';
import createUserTable from './user/user.model.js';
import createTeacherTable from './teacher/teacher.model.js';
import teacherRoutes from './teacher/teacher.route.js';
import { errorHandler } from './utils/globalErrorHandler.js';
import noticeTable from './notice/notice.model.js';
import authRoutes from './auth/auth.routes.js';
import noticeRoutes from './notice/notice.route.js';
import cors from 'cors'
import downloadRoute from './downloads/download.route.js';
import downloadTable from './downloads/download.model.js';
const app = express()
//Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin:'http://localhost:5173',
  credentials:true
}))

// ✅ Routes
app.use('/api/auth',authRoutes)
app.use('/api/teachers',teacherRoutes);
app.use('/api/notices',noticeRoutes)
app.use('/api/downloads',downloadRoute)


app.use(errorHandler)
const initAdmin = async () => {
  
  const checkSql = `SELECT * FROM users WHERE email = ?`;

  db.get(checkSql, [EnvConfigurations.USER], async (err, row) => {
    if (err) {
      console.error("Check error:", err.message);
      return;
    }

    if (row) {
      console.log("Admin already exists");
      return;
    }

    try {
     
      const hashedPassword = await bcrypt.hash(EnvConfigurations.PASSWORD.trim(), 10);

      const insertSql = `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`;

      db.run(
        insertSql,
        ["Prakash Neupane", EnvConfigurations.USER, hashedPassword, "admin"],
        function (err) {
          if (err) console.error("Insert error:", err.message);
          else console.log("Admin created successfully");
        }
      );
    } catch (error) {
      console.error("Hash error:", error);
    }
  });
};

// ✅ Start server
const startServer = async () => {
  databaseConnection();
  createUserTable();
  createTeacherTable();
  noticeTable()
  downloadTable()
  await initAdmin();

  app.listen(EnvConfigurations.PORT, () => {
    console.log(`Server listening on PORT ${EnvConfigurations.PORT}`);
  });
};

startServer();