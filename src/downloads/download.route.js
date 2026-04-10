import express from "express";
import uploadFields from "../middleware/upload.js";
import DownloadControllers from "./download.controller.js";
const downloadRoute = express.Router();
downloadRoute.post("/",uploadFields,DownloadControllers.createDownload);
downloadRoute.get("/",DownloadControllers.getAllDownloads);
downloadRoute.get("/:id",DownloadControllers.getDownloadById);
downloadRoute.put("/:id",uploadFields,DownloadControllers.updateDownload);
downloadRoute.delete("/:id",DownloadControllers.deleteDownload);

export default downloadRoute;
