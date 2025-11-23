// import multer from "multer";
// import path from "path";

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "/uploads");
//   },
//   filename: (req, file, cb) => {
//     const uniqueName =
//       Date.now() +
//       "-" +
//       Math.round(Math.random() * 1e9) +
//       path.extname(file.originalname);
//     cb(null, "avatar", uniqueName);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith("image/")) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only images allowed!"), false); // Reject
//   }
// };

// const upload = multer({
//   storage,
//   limits: { fileSize: 5 * 1024 * 1024 },
//   fileFilter,
// });

// export const uploadAvatar = (req, res, next) => {
//   const uploadSingle = upload.single("avatar");
//   uploadSingle(req, res, (err) => {
//     if (err) {
//       return next(err); // Error ko next mein pass (global handler handle karega)
//     }
//     next(); // Success
//   });
// };

// export default upload;
//
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url"; // ES modules ke liye __dirname

// __dirname fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Debug: Yeh print hoga server start pe
console.log("Current __dirname (Multer Config):", __dirname); // Output: D:\introToBac\backend\middleware

// Storage: Absolute path use karo
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "..", "uploads"); // .. se ek folder upar (backend/uploads)
    console.log("Upload Destination Path:", uploadPath); // Extra debug: Full path dekho
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || ".jpg";
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const fullName = `avatar-${uniqueName}${ext}`;
    cb(null, fullName);
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files allowed!"), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

export const uploadAvatar = upload.single("avatar");
export default upload;
