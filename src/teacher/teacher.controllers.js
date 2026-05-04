import cloudinary from "../config/cloudinaryConfig.js";
import TeacherServices from "./teacher.services.js";

class TeacherControllers {
  static async createTeacher(req, res, next) {
    try {
      const file = req?.files?.imageUrl?.[0] || null;
      if (file) {
        const upload = await cloudinary.uploader.upload(file.path, {
          folder: "teachers",
        });
        req.body.imageUrl = await upload.secure_url;
      }else{
          req.body.imageUrl = null;
      }
      const newTeacher = await TeacherServices.createTeacher(req.body);
      res.status(201).json({
        message: "teacher created successfully",
        newTeacher,
      });
    } catch (err) {
      next(err);
    }
  }
  static async getAllTeachers(req, res, next) {
    try {
      const allTeachers = await TeacherServices.getTeachers();
      res.status(200).json({
        allTeachers,
      });
    } catch (err) {
      next(err);
    }
  }
  static async getTeacher(req, res, next) {
    try {
      const id = parseInt(req.params.id);

      const teacher = await TeacherServices.getTeacher(id);
      res.status(200).json({ teacher });
    } catch (error) {
      next(error);
    }
  }
  static async updateTeacher(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const file = req?.file;
      if (file) {
        const upload = await cloudinary.uploader.upload(file.path, {
          folder: "teachers",
        });
        req.body.imageUrl = upload.secure_url;
      }
      const updatedTeacher = await TeacherServices.updateTeacher(id, req.body);
      res.status(200).json({
        updatedTeacher,
      });
    } catch (err) {
      next(err);
    }
  }
  static async deleteTeacher(req, res, next) {
    try {
      const id = parseInt(req.params.id);
      const deleteTeacher = await TeacherServices.deleteTeacher(id);
      res.status(200).json({
        message: deleteTeacher.message,
      });
    } catch (err) {
      next(err);
    }
  }
}

export default TeacherControllers;
