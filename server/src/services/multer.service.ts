import multer, { memoryStorage } from "multer";
import { AllowedTypes } from "../modules/uploads/upload.type.js";

export const upload = multer({
  storage: memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    const allowedTypes: AllowedTypes[] = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype as AllowedTypes)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  },
});
