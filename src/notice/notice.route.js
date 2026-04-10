import express from "express";
import NoticeControllers from "./notice.controller.js";
import uploadFields from "../middleware/upload.js";
const noticeRoutes = express.Router();
noticeRoutes.post("/",uploadFields,NoticeControllers.createNotice);
noticeRoutes.get("/",NoticeControllers.getAllNotices);
noticeRoutes.get("/:id",NoticeControllers.getNoticeById);
noticeRoutes.put("/:id",uploadFields,NoticeControllers.updateNotice);
noticeRoutes.delete("/:id",NoticeControllers.deleteNotice);

export default noticeRoutes;
