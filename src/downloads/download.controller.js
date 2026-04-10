import DownloadServices from "./download.service.js";
import cloudinary from "../config/cloudinaryConfig.js";

class DownloadControllers {
  static async createDownload(req, res, next) {
    try {
      const file = req?.files.downloadUrl[0];
      console.log(file);
      if (file) {
        const upload = await cloudinary.uploader.upload(file.path, {
          folder: "notices",
        });
        req.body.noticeUrl = upload.secure_url;
      }
      const newNotice = await DownloadServices.createDownload(req.body);
      res.status(201).json(newNotice);
    } catch (err) {
      next(err);
    }
  }
  static async getAllDownloads(req, res, next) {
    try {
      const downloads = await DownloadServices.getAllDownloads();
      res.status(200).json(downloads);
    } catch (err) {
      next(err);
    }
  }
  static async getDownloadById(req, res, next) {
    try {
      const { id } = req.params;
      const download = await NoticeServices.getNoticeById(parseInt(id));
      res.status(200).json(download);
    } catch (err) {
      next(err);
    }
  }
  static async updateDownload(req, res, next) {
    try {
      const { id } = req.params;
      const file = req?.files.downloadUrl?.[0];
      if (file) {
        const upload = await cloudinary.uploader.upload(file.path, {
          folder: "notices",
        });
        req.body.noticeUrl = upload.secure_url;
      }
      const updatedNotice = await DownloadServices.updateDownload(
        parseInt(id),
        req.body,
      );
      res.status(200).json(updatedNotice);
    } catch (err) {
      next(err);
    }
  }
  static async deleteDownload(req, res, next) {
    try {
      const { id } = req.params;
      const deletedNotice = await DownloadServices.deleteDownload(parseInt(id));
      res.status(200).json(deletedNotice);
    } catch (err) {
      next(err);
    }
  }
}

export default DownloadControllers;
