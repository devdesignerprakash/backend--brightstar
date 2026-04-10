import multer from "multer";
// import fs from "fs";
// import path from "path";

// create uploads folder if not exists
// const uploadPath = path.join(process.cwd(), "uploads");
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath);
// }

const storage = multer.diskStorage({
  // destination: function (req, file, cb) {
  //   cb(null, uploadPath);
  // },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});


const upload = multer({ storage:storage});
const uploadFields= upload.fields(
[
  { name: "imageUrl", maxCount: 1 },
  { name: "noticeUrl", maxCount: 1 },
  { name: "files", maxCount: 5 },
]);

export default uploadFields;
