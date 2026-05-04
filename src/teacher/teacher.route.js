import express from 'express'
import TeacherControllers from '../teacher/teacher.controllers.js'
import { verifyToken } from '../middleware/verifyToken.js';
import { checkRole } from '../middleware/role.js';
import uploadFields from '../middleware/upload.js';
const teacherRoutes= express.Router()
teacherRoutes.use("/teachers",verifyToken, checkRole("admin"));
teacherRoutes.post('/',uploadFields,TeacherControllers.createTeacher)
teacherRoutes.get('/',TeacherControllers.getAllTeachers)
teacherRoutes.get('/:id',TeacherControllers.getTeacher)
teacherRoutes.put('/:id',uploadFields,TeacherControllers.updateTeacher)
teacherRoutes.delete('/:id',TeacherControllers.deleteTeacher)
export default teacherRoutes